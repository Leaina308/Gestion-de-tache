import { useState } from "react";

const VIDE = { titre: "", description: "", categorie: "Travail", priorite: "Moyenne", date_debut: "", date_fin: "" };

export default function FormulaireTache({ initial, onEnvoyer, onAnnuler }) {
  // "?? ''" évite les valeurs null venant de la base
  const [champs, setChamps] = useState(() =>
    initial
      ? { ...initial, description: initial.description ?? "", date_debut: initial.date_debut ?? "", date_fin: initial.date_fin ?? "" }
      : VIDE
  );

  const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    if (!champs.titre.trim()) return;
    if ((await onEnvoyer(champs)) && !initial) setChamps(VIDE);
  };

  return (
    <form className="carte" onSubmit={envoyer}>
      <label>Titre
        <input name="titre" value={champs.titre} onChange={changer} maxLength={255} required />
      </label>
      <label>Description
        <textarea name="description" value={champs.description} onChange={changer} rows={2} maxLength={1000} />
      </label>
      <div className="dates">
        <label>Catégorie
          <select name="categorie" value={champs.categorie} onChange={changer}>
            <option>Travail</option>
            <option>Études</option>
            <option>Personnel</option>
            <option>Autre</option>
          </select>
        </label>
        <label>Priorité
          <select name="priorite" value={champs.priorite} onChange={changer}>
            <option>Haute</option>
            <option>Moyenne</option>
            <option>Basse</option>
          </select>
        </label>
      </div>
      <div className="dates">
        <label>Début
          <input type="date" name="date_debut" value={champs.date_debut} onChange={changer} />
        </label>
        <label>Fin
          <input type="date" name="date_fin" value={champs.date_fin} min={champs.date_debut} onChange={changer} />
        </label>
      </div>
      <button className="principal">{initial ? "Enregistrer" : "Ajouter la tâche"}</button>
      {onAnnuler && <button type="button" onClick={onAnnuler}>Annuler</button>}
    </form>
  );
}