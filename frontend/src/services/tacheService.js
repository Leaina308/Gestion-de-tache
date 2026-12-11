import { requete } from "./api";

export const tacheService = {
  lister: () => requete("/taches"),
  ajouter: (tache) => requete("/taches", "POST", tache),
  modifier: (tache) => requete(`/taches/${tache.id}`, "PUT", tache),
  supprimer: (id) => requete(`/taches/${id}`, "DELETE"),
};
