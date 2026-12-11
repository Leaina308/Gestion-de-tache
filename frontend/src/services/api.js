export async function requete(chemin, method = "GET", donnees) {
  const token = localStorage.getItem("token");
  const estFichier = donnees instanceof FormData;

  const reponse = await fetch(`${import.meta.env.VITE_API_URL}${chemin}`, {
    method,
    headers: {
      ...(!estFichier && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: estFichier ? donnees : donnees ? JSON.stringify(donnees) : undefined,
  }).catch(() => {
    throw new Error("Impossible de joindre le serveur");
  });

  if (reponse.status === 401 && token) {
    localStorage.removeItem("token");
    localStorage.removeItem("nom");
    window.location.reload();
  }
  if (reponse.status === 204) return null;

  const resultat = await reponse.json().catch(() => ({}));
  if (!reponse.ok) throw new Error(resultat.message || `Erreur ${reponse.status}`);
  return resultat;
}