import db from "../config/db.js";

const CATEGORIES = ["Travail", "Études", "Personnel", "Autre"];
const PRIORITES = ["Haute", "Moyenne", "Basse"];

function lireTache(body = {}) {
  const tache = {
    titre: String(body.titre ?? "").trim(),
    description: String(body.description ?? "").trim(),
    categorie: CATEGORIES.includes(body.categorie) ? body.categorie : "Autre",
    priorite: PRIORITES.includes(body.priorite) ? body.priorite : "Moyenne",
    date_debut: body.date_debut || null,
    date_fin: body.date_fin || null,
    terminee: Boolean(body.terminee),
  };
  let erreur = "";
  if (!tache.titre) erreur = "Titre obligatoire";
  else if (tache.date_debut && tache.date_fin && tache.date_fin < tache.date_debut) {
    erreur = "La date de fin doit être après la date de début";
  }
  return { tache, erreur };
}

const valeurs = (t) => [t.titre, t.description, t.categorie, t.priorite, t.date_debut, t.date_fin, t.terminee];

// Listes des taches
export const listerTaches = async (req, res) => {
  const [taches] = await db.execute(
    "SELECT * FROM taches WHERE utilisateur_id = ? ORDER BY id DESC",
    [req.utilisateurId]
  );
  res.json(taches);
};

// Ajout de tache
export const ajouterTache = async (req, res) => {
  const { tache, erreur } = lireTache(req.body);
  if (erreur) return res.status(400).json({ message: erreur });

  const [r] = await db.execute(
    `INSERT INTO taches (titre, description, categorie, priorite, date_debut, date_fin, terminee, utilisateur_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [...valeurs(tache), req.utilisateurId]
  );
  res.status(201).json({ id: r.insertId, ...tache });
};

// Modifier d'un tache
export const modifierTache = async (req, res) => {
  const { tache, erreur } = lireTache(req.body);
  if (erreur) return res.status(400).json({ message: erreur });

  const [r] = await db.execute(
    `UPDATE taches SET titre = ?, description = ?, categorie = ?, priorite = ?, date_debut = ?, date_fin = ?, terminee = ?
     WHERE id = ? AND utilisateur_id = ?`,
    [...valeurs(tache), req.params.id, req.utilisateurId]
  );
  if (!r.affectedRows) return res.status(404).json({ message: "Tâche introuvable" });
  res.json({ message: "Tâche modifiée" });
};

// Supprimer une tache
export const supprimerTache = async (req, res) => {
  const [r] = await db.execute(
    "DELETE FROM taches WHERE id = ? AND utilisateur_id = ?",
    [req.params.id, req.utilisateurId]
  );
  if (!r.affectedRows) return res.status(404).json({ message: "Tâche introuvable" });
  res.status(204).end();
};