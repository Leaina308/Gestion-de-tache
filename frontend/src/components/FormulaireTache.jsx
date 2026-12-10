import { useState } from "react";

export default function FormulaireTache({ onAjouter }) {
  const [titre, setTitre] = useState("");

  const envoyer = async (e) => {
    e.preventDefault();
    if (!titre.trim()) return;
    if (await onAjouter(titre.trim())) setTitre("");
  };

  return (
    <form className="formulaire" onSubmit={envoyer}>
      <input
        value={titre}
        onChange={(e) => setTitre(e.target.value)}
        placeholder="Que devez-vous faire ?"
        maxLength={255}
      />
      <button className="principal">Ajouter</button>
    </form>
  );
}