import TacheItem from "./TacheItem";

export default function ListeTaches({ taches, onModifier, onSupprimer }) {
  if (!taches.length) return <p className="vide">Aucune tâche à afficher.</p>;

  return (
    <ul>
      {taches.map((tache) => (
        <TacheItem
          key={tache.id}
          tache={tache}
          onModifier={onModifier}
          onSupprimer={onSupprimer}
        />
      ))}
    </ul>
  );
}