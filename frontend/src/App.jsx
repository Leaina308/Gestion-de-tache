import { useState, useEffect } from "react";
import Connexion from "./components/Connexion";
import TableauTaches from "./components/TableauTaches";
import Profil from "./components/Profil";

export default function App() {
  const [nom, setNom] = useState(localStorage.getItem("nom"));
  const [page, setPage] = useState("taches");
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "sombre");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const changerNom = (nouveau) => {
    localStorage.setItem("nom", nouveau);
    setNom(nouveau);
  };

  const connecter = (session) => {
    localStorage.setItem("token", session.token);
    changerNom(session.nom);
  };

  const deconnecter = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("nom");
    setPage("taches");
    setNom(null);
  };

  if (!nom) return <Connexion onConnecter={connecter} />;
  if (page === "profil") return <Profil onRetour={() => setPage("taches")} onNom={changerNom} />;

  return (
    <TableauTaches
      nom={nom}
      theme={theme}
      onTheme={() => setTheme(theme === "sombre" ? "clair" : "sombre")}
      onProfil={() => setPage("profil")}
      onDeconnecter={deconnecter}
    />
  );
}