import { useState } from "react";

export default function TacheItem({ tache, onModifier, onSupprimer }) {
  const [edition, setEdition] = useState(false);
  const [titre, setTitre] = useState(tache.titre);

  const enregistrer = async (e) => {
    e.preventDefault();
    if (!titre.trim()) return;
    if (await onModifier({ ...tache, titre: titre.trim() })) setEdition(false);
  };

  if (edition) {
    return (
      <li>
        <form className="formulaire" onSubmit={enregistrer}>
          <input value={titre} onChange={(e) => setTitre(e.target.value)} autoFocus />
          <button className="principal">OK</button>
          <button type="button" onClick={() => setEdition(false)}>Annuler</button>
        </form>
      </li>
    );
  }

  return (
    <li className={tache.terminee ? "terminee" : ""}>
      <label>
        <input
          type="checkbox"
          checked={Boolean(tache.terminee)}
          onChange={() => onModifier({ ...tache, terminee: !tache.terminee })}
        />
        <span>{tache.titre}</span>
      </label>
      <button onClick={() => { setTitre(tache.titre); setEdition(true); }}>Modifier</button>
      <button className="danger" onClick={() => confirm("Supprimer cette tâche ?") && onSupprimer(tache.id)}>
        Supprimer
      </button>
    </li>
  );
}