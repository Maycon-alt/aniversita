function AnimalModal({ animal, fecharModal }) {
  if (!animal) return null;

  return (
    <div className="overlay" onClick={fecharModal}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="fechar"
          onClick={fecharModal}
        >
          ✕
        </button>

        <img
          src={animal.foto}
          alt={animal.nome}
        />

        <h2>{animal.nome}</h2>

        <p>
          <strong>Idade:</strong> {animal.idade}
        </p>

        <p>
          <strong>Sexo:</strong> {animal.sexo}
        </p>

        <p>
          <strong>Porte:</strong> {animal.porte}
        </p>

        <p className="descricao">
          {animal.descricao}
        </p>

        <a
          href="https://forms.gle/SEU_FORMULARIO"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-adotar"
        >
          Quero Adotar ❤️
        </a>
      </div>
    </div>
  );
}

export default AnimalModal;