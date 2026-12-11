import { useState } from "react";
import { requete } from "../services/api";

export default function Connexion({ onConnecter }) {
  const [inscription, setInscription] = useState(false);
  const [champs, setChamps] = useState({ nom: "", email: "", mot_de_passe: "" });
  const [erreur, setErreur] = useState("");

  const changer = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

  const envoyer = async (e) => {
    e.preventDefault();
    try {
      setErreur("");
      const route = inscription ? "/auth/inscription" : "/auth/connexion";
      onConnecter(await requete(route, "POST", champs));
    } catch (err) {
      setErreur(err.message);
    }
  };

  return (
    <div className="page-connexion">
      <form className="carte" onSubmit={envoyer}>
        <h1>{inscription ? "Créer un compte" : "Connexion"}</h1>
        {inscription && <input name="nom" placeholder="Nom" value={champs.nom} onChange={changer} required />}
        <input name="email" type="email" placeholder="E-mail" value={champs.email} onChange={changer} required />
        <input name="mot_de_passe" type="password" placeholder="Mot de passe" minLength={8}
          value={champs.mot_de_passe} onChange={changer} required />
        {erreur && <p className="erreur">{erreur}</p>}
        <button className="principal">{inscription ? "S'inscrire" : "Se connecter"}</button>
        <button type="button" onClick={() => { setInscription(!inscription); setErreur(""); }}>
          {inscription ? "J'ai déjà un compte" : "Créer un compte"}
        </button>
      </form>
    </div>
  );
}