import CharacterCard from "./CharacterCard";

export default function CharacterList({ charactersData }) {
  return (
    <div className="character__list">
      {charactersData.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  );
}
