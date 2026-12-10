export default function Statistiques({ total, terminees }) {
  const pourcentage = total ? Math.round((terminees / total) * 100) : 0;

  return (
    <section>
      <div className="stats">
        <div><strong>{total}</strong><span>Total</span></div>
        <div><strong>{total - terminees}</strong><span>En cours</span></div>
        <div><strong>{terminees}</strong><span>Terminées</span></div>
      </div>
      <div className="barre"><div style={{ width: `${pourcentage}%` }} /></div>
    </section>
  );
}