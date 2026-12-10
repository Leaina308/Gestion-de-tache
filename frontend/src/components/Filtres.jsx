const OPTIONS = ["Toutes", "En cours", "Terminées"];

export default function Filtres({ actif, onChanger }) {
  return (
    <nav className="filtres">
      {OPTIONS.map((option) => (
        <button
          key={option}
          className={option === actif ? "actif" : ""}
          onClick={() => onChanger(option)}
        >
          {option}
        </button>
      ))}
    </nav>
  );
}