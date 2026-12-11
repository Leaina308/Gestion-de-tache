export function introuvable(req, res) {
  res.status(404).json({ message: "Page introuvable" });
}

export function gestionErreurs(err, req, res, next) {
  console.error(err);
  if (res.headersSent) return next(err);

  const statut = err.status >= 400 && err.status < 500 ? err.status : 500;
  res.status(statut).json({
    message: statut === 500 ? "Une erreur est survenue. Réessayez plus tard." : "Requête invalide",
  });
}