import { useEffect, useState } from "react";
import { useTaches } from "../hooks/useTaches";
import Statistiques from "./Statistiques";
import FormulaireTache from "./FormulaireTache";
import Filtres from "./Filtres";
import ListeTaches from "./ListeTaches";
import Alertes from "./Alertes";
import Avatar from "./Avatar";
import { requete } from "../services/api";

const RANG = { Haute: 0, Moyenne: 1, Basse: 2 };
const normaliser = (texte) =>
  (texte ?? "").normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export default function TableauTaches({ nom, theme, onTheme, onProfil, onDeconnecter }) {
  const { taches, chargement, erreur, ajouter, modifier, supprimer } = useTaches();
  const [filtre, setFiltre] = useState("Toutes");
  const [recherche, setRecherche] = useState("");
  const [tri, setTri] = useState("recent");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;
    const minuteur = setTimeout(() => setMessage(""), 3000);
    return () => clearTimeout(minuteur);
  }, [message]);
    const [photo, setPhoto] = useState(null);

  useEffect(() => {
    requete("/profil").then((p) => setPhoto(p.photo)).catch(() => {});
  }, []);

  const avecMessage = (action, texte) => async (valeur) => {
    const ok = await action(valeur);
    if (ok) setMessage(texte);
    return ok;
  };

  const groupes = {
    "Toutes": taches,
    "En cours": taches.filter((t) => !t.terminee),
    "Terminées": taches.filter((t) => t.terminee),
  };

  const triees = groupes[filtre]
    .filter((t) =>
      normaliser(`${t.titre} ${t.description} ${t.categorie}`).includes(normaliser(recherche.trim()))
    )
    .sort((a, b) => {
      if (tri === "priorite") return RANG[a.priorite] - RANG[b.priorite];
      if (tri === "date") return (a.date_fin || "9999").localeCompare(b.date_fin || "9999");
      return b.id - a.id;
    });
    

  return (
    <main>
      <div className="haut">
        <div className="utilisateur">
          <Avatar photo={photo} nom={nom} />
          <span>Bonjour, {nom}</span>
          <button onClick={onTheme}>{theme === "sombre" ? "☀️ Clair" : "🌙 Sombre"}</button>
          <button onClick={onProfil}>Profil</button>
          <button onClick={onDeconnecter}>Se déconnecter</button>
        </div>
        <Statistiques total={taches.length} terminees={groupes["Terminées"].length} />
      </div>

      <aside>
        <FormulaireTache onEnvoyer={avecMessage(ajouter, "Tâche ajoutée")} />
      </aside>

      <section className="contenu">
        <Alertes taches={taches} />
        <div className="outils">
          <input type="search" placeholder="Rechercher une tâche…" aria-label="Rechercher une tâche"
            value={recherche} onChange={(e) => setRecherche(e.target.value)} />
          <select value={tri} onChange={(e) => setTri(e.target.value)} aria-label="Trier les tâches">
            <option value="recent">Les plus récentes</option>
            <option value="date">Date de fin proche</option>
            <option value="priorite">Priorité haute</option>
          </select>
        </div>
        <Filtres groupes={groupes} actif={filtre} onChanger={setFiltre} />
        {erreur && <p className="erreur">{erreur}</p>}
        <div className="zone-liste">
          {chargement ? (
            <p className="vide">Chargement…</p>
          ) : (
            <ListeTaches
              taches={triees}
              onModifier={avecMessage(modifier, "Tâche modifiée")}
              onSupprimer={avecMessage(supprimer, "Tâche supprimée")}
            />
          )}
        </div>
      </section>

      {message && <p className="toast" role="status">✓ {message}</p>}
    </main>
  );
}