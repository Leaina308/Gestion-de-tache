import { useEffect, useState } from "react";
import { requete } from "../services/api";
import Avatar from "./Avatar";

export default function Profil({ onRetour, onNom }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [mdp, setMdp] = useState({ ancien: "", nouveau: "" });
  const [info, setInfo] = useState({ texte: "", erreur: false });
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    requete("/profil")
      .then((p) => { setNom(p.nom); setEmail(p.email); setPhoto(p.photo); })
      .catch((e) => setInfo({ texte: e.message, erreur: true }));
  }, []);

  const executer = async (e, action, texte) => {
    e.preventDefault();
    try {
      await action();
      setInfo({ texte, erreur: false });
    } catch (err) {
      setInfo({ texte: err.message, erreur: true });
    }
  };

  const enregistrerNom = (e) =>
    executer(e, async () => onNom((await requete("/profil", "PUT", { nom })).nom), "Nom modifié");

  const enregistrerMdp = (e) =>
    executer(e, async () => {
      await requete("/profil/mot-de-passe", "PUT", mdp);
      setMdp({ ancien: "", nouveau: "" });
    }, "Mot de passe modifié");

  const changerPhoto = (e) => {
    const fichier = e.target.files[0];
    if (!fichier) return;
    const donnees = new FormData();
    donnees.append("photo", fichier);
    executer(e, async () => setPhoto((await requete("/profil/photo", "PUT", donnees)).photo), "Photo modifiée");
  };

  return (
    <div className="page-profil">
      <button onClick={onRetour}>← Retour aux tâches</button>
      <h1>Mon profil</h1>
      <Avatar photo={photo} nom={nom} taille={96} />
      <label className="doux">Changer la photo (2 Mo maximum)
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={changerPhoto} />
      </label>
      <p className="doux">{email}</p>
      {info.texte && <p className={info.erreur ? "erreur" : "succes"}>{info.texte}</p>}

      <form className="carte" onSubmit={enregistrerNom}>
        <label>Nom
          <input value={nom} onChange={(e) => setNom(e.target.value)} maxLength={100} required />
        </label>
        <button className="principal">Enregistrer le nom</button>
      </form>

      <form className="carte" onSubmit={enregistrerMdp}>
        <label>Ancien mot de passe
          <input type="password" value={mdp.ancien} required
            onChange={(e) => setMdp({ ...mdp, ancien: e.target.value })} />
        </label>
        <label>Nouveau mot de passe
          <input type="password" value={mdp.nouveau} minLength={8} required
            onChange={(e) => setMdp({ ...mdp, nouveau: e.target.value })} />
        </label>
        <button className="principal">Changer le mot de passe</button>
      </form>
    </div>
  );
}