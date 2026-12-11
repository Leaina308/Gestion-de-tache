export default function Statistiques({ total, terminees }) {
  const pourcentage = total ? Math.round((terminees / total) * 100) : 0;

  return (
    <section>
      <header>
        <h1>Mes tâches</h1>
        <strong>{pourcentage} %</strong>
      </header>
      <div className="barre"><div style={{ width: `${pourcentage}%` }} /></div>
    </section>
  );
}