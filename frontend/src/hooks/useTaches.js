// Logique : 
import { useEffect, useState } from "react";
import { tacheService } from "../services/tacheService";

export function useTaches() {
  const [taches, setTaches] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    tacheService.lister()
      .then(setTaches)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false));
  }, []);

  const executer = async (action) => {
    try {
      setErreur("");
      await action();
      return true;
    } catch (e) {
      setErreur(e.message);
      return false;
    }
  };

  const ajouter = (titre) =>
    executer(async () => {
      const nouvelle = await tacheService.ajouter(titre);
      setTaches((liste) => [nouvelle, ...liste]);
    });

  const modifier = (tache) =>
    executer(async () => {
      await tacheService.modifier(tache);
      setTaches((liste) => liste.map((t) => (t.id === tache.id ? tache : t)));
    });

  const supprimer = (id) =>
    executer(async () => {
      await tacheService.supprimer(id);
      setTaches((liste) => liste.filter((t) => t.id !== id));
    });

  return { taches, chargement, erreur, ajouter, modifier, supprimer };
}