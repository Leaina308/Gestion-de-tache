// Appelle de l'API
const URL = `${import.meta.env.VITE_API_URL}/taches`;

async function requete(url, method = "GET", donnees) {
  const reponse = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: donnees ? JSON.stringify(donnees) : undefined,
  }).catch(() => {
    throw new Error("Impossible de joindre le serveur");
  });

  if (!reponse.ok) throw new Error(`Erreur ${reponse.status}`);
  return reponse.status === 204 ? null : reponse.json();
}

export const tacheService = {
  lister: () => requete(URL),
  ajouter: (titre) => requete(URL, "POST", { titre }),
  modifier: (t) => requete(`${URL}/${t.id}`, "PUT", t),
  supprimer: (id) => requete(`${URL}/${id}`, "DELETE"),
};