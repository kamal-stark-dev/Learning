export default function CharacterCard({ character }) {
  return (
    <div className="character__card">
      <img
        src={character.images?.[0]}
        alt={character.name}
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = "/placeholder.png";
        }}
      />

      <h3>{character.name}</h3>
    </div>
  );
}
