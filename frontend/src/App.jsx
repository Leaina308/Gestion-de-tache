import { useState } from "react";
import { useTaches } from "./hooks/useTaches";
import Statistiques from "./components/Statistiques";
import FormulaireTache from "./components/FormulaireTache";
import Filtres from "./components/Filtres";
import ListeTaches from "./components/ListeTaches";

export default function App() {
  const { taches, chargement, erreur, ajouter, modifier, supprimer } = useTaches();
  const [filtre, setFiltre] = useState("Toutes");

  const visibles = taches.filter((t) => {
    if (filtre === "En cours") return !t.terminee;
    if (filtre === "Terminées") return Boolean(t.terminee);
    return true;
  });

  return (
    <main>
      <header>
        <h1>Mes tâches</h1>
        <p>Organisez votre journée simplement.</p>
      </header>

      <Statistiques total={taches.length} terminees={taches.filter((t) => t.terminee).length} />
      <FormulaireTache onAjouter={ajouter} />
      <Filtres actif={filtre} onChanger={setFiltre} />

      {erreur && <p className="erreur">{erreur}</p>}
      {chargement ? (
        <p className="vide">Chargement…</p>
      ) : (
        <ListeTaches taches={visibles} onModifier={modifier} onSupprimer={supprimer} />
      )}
    </main>
  );
}