export default function Filtres({ groupes, actif, onChanger }) {
  return (
    <nav className="filtres">
      {Object.entries(groupes).map(([nom, liste]) => (
        <button
          key={nom}
          className={nom === actif ? "actif" : ""}
          onClick={() => onChanger(nom)}
        >
          {nom} · {liste.length}
        </button>
      ))}
    </nav>
  );
}