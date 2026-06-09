function Contato() {
  return (
    <section id="contato" className="contato">

      <div className="titulo-secao">
        <span className="tag">
          📞 Fale Conosco
        </span>

        <h2>Entre em Contato</h2>

        <p>
          Tem dúvidas sobre o processo de adoção
          ou deseja mais informações sobre algum
          animal? Nossa equipe está pronta para ajudar.
        </p>
      </div>

      <div className="contato-grid">

        <div className="contato-card">
          <div className="icone">
            📱
          </div>

          <h3>WhatsApp</h3>

          <p>(85) 99999-9999</p>
        </div>

        <div className="contato-card">
          <div className="icone">
            📸
          </div>

          <h3>Instagram</h3>

          <p>@adoteamor</p>
        </div>

        <div className="contato-card">
          <div className="icone">
            📧
          </div>

          <h3>Email</h3>

          <p>contato@adoteamor.com</p>
        </div>

      </div>

    </section>
  );
}

export default Contato;