import db from "../config/db.js";

// Listes des taches
export const listerTaches = async (req, res) => {
  const [taches] = await db.query("SELECT * FROM taches ORDER BY id DESC");
  res.json(taches);
};

// Ajouter une tache
export const ajouterTache = async (req, res) => {
  const titre = req.body?.titre?.trim();
  if (!titre) return res.status(400).json({ message: "Titre obligatoire" });

  const [resultat] = await db.execute("INSERT INTO taches (titre) VALUES (?)", [titre]);
  res.status(201).json({ id: resultat.insertId, titre, terminee: 0 });
};

// Modifier une tache
export const modifierTache = async (req, res) => {
  const titre = req.body?.titre?.trim();
  const terminee = Boolean(req.body?.terminee);
  if (!titre) return res.status(400).json({ message: "Titre obligatoire" });

  const [resultat] = await db.execute(
    "UPDATE taches SET titre = ?, terminee = ? WHERE id = ?",
    [titre, terminee, req.params.id]
  );
  if (!resultat.affectedRows) return res.status(404).json({ message: "Tâche introuvable" });
  res.json({ message: "Tâche modifiée" });
};

// Supprimer une tache
export const supprimerTache = async (req, res) => {
  const [resultat] = await db.execute("DELETE FROM taches WHERE id = ?", [req.params.id]);
  if (!resultat.affectedRows) return res.status(404).json({ message: "Tâche introuvable" });
  res.status(204).end();
};