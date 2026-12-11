export function joursRestants(dateFin) {
  const [a, m, j] = dateFin.split("-").map(Number);
  const n = new Date();
  const aujourdhui = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  return (Date.UTC(a, m - 1, j) - aujourdhui) / 86400000;
}

export const estUrgente = (t) =>
  !t.terminee && Boolean(t.date_fin) && joursRestants(t.date_fin) <= 5;

export function messageEcheance(dateFin) {
  const j = joursRestants(dateFin);
  if (j < 0) return `En retard de ${-j} jour(s)`;
  if (j === 0) return "Se termine aujourd'hui";
  return `Se termine dans ${j} jour(s)`;
}