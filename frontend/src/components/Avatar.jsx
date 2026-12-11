export default function Avatar({ photo, nom, taille = 40 }) {
  const style = { width: taille, height: taille };

  return photo ? (
    <img className="avatar" style={style} alt={`Photo de ${nom}`}
      src={`${import.meta.env.VITE_API_URL}/uploads/${photo}`} />
  ) : (
    <span className="avatar" style={style}>{nom?.[0]?.toUpperCase()}</span>
  );
}