import { useRef, useState } from "react";
import FormulaireTache from "./FormulaireTache";
import { estUrgente, messageEcheance } from "../utils/dates";

const afficher = (date) => (date ? date.split("-").reverse().join("/") : "—");

export default function TacheItem({ tache, onModifier, onSupprimer }) {
  const [edition, setEdition] = useState(false);
  const dialogue = useRef(null);

  if (edition) {
    return (
      <li>
        <FormulaireTache
          initial={tache}
          onAnnuler={() => setEdition(false)}
          onEnvoyer={async (t) => {
            const ok = await onModifier(t);
            if (ok) setEdition(false);
            return ok;
          }}
        />
      </li>
    );
  }

  return (
    <li className={tache.terminee ? "terminee" : ""}>
      <label>
        <input type="checkbox" checked={Boolean(tache.terminee)}
          onChange={() => onModifier({ ...tache, terminee: !tache.terminee })} />
        <span className="titre">{tache.titre}</span>
      </label>
      <button onClick={() => setEdition(true)}>Modifier</button>
      <button className="danger" onClick={() => dialogue.current.showModal()}>Supprimer</button>

      <div className="details">
        {tache.description && <p>{tache.description}</p>}
        <span className={`priorite ${tache.priorite}`}>{tache.priorite}</span>{" "}
        <small><b>{tache.categorie}</b> · Du {afficher(tache.date_debut)} au {afficher(tache.date_fin)}</small>
        {estUrgente(tache) && <p className="echeance">⚠ {messageEcheance(tache.date_fin)}</p>}
      </div>

      <dialog ref={dialogue}>
        <h2>Supprimer cette tâche ?</h2>
        <p>« {tache.titre} » sera supprimée définitivement.</p>
        <div className="actions">
          <button onClick={() => dialogue.current.close()}>Annuler</button>
          <button className="supprimer" onClick={() => { dialogue.current.close(); onSupprimer(tache.id); }}>
            Supprimer
          </button>
        </div>
      </dialog>
    </li>
  );
}