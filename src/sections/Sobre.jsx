function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="sobre-img">
        <img
          src="https://images.unsplash.com/photo-1518717758536-85ae29035b6d"
          alt="Cachorro feliz"
        />
      </div>

      <div className="sobre-content">
        <span className="tag">
          🐾 Quem Somos
        </span>

        <h2>
          Transformando vidas através da adoção
        </h2>

        <p>
          Somos um projeto dedicado ao resgate,
          cuidado e adoção responsável de cães e
          gatos. Nossa missão é conectar animais
          que precisam de um lar com famílias que
          desejam oferecer amor, carinho e
          segurança.
        </p>

        <div className="valores">

          <div className="valor">
            ❤️ Amor
          </div>

          <div className="valor">
            🏠 Responsabilidade
          </div>

          <div className="valor">
            🐾 Bem-estar Animal
          </div>

        </div>
      </div>
    </section>
  );
}

export default Sobre;