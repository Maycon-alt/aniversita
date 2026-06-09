function AnimalCard({ animal, abrirModal }) {
  return (
    <div className="card">
      <img
        src={animal.foto}
        alt={animal.nome}
      />

      <div className="card-content">
        <h3>{animal.nome}</h3>

        <p>{animal.idade}</p>
        <p className="especie">{animal.especie}</p>

        <button
          onClick={() => abrirModal(animal)}
        >
          Saiba Mais
        </button>
      </div>
    </div>
  );
}

export default AnimalCard;