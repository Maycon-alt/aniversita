function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-col">
          <h3>🐾 Adote Amor</h3>

          <p>
            Conectando animais resgatados a
            famílias responsáveis e cheias de amor.
          </p>
        </div>

        <div className="footer-col">
          <h4>Links Rápidos</h4>

          <a href="#sobre">Sobre</a>

          <a href="#como-funciona">
            Como Funciona
          </a>

          <a href="#animais">
            Animais
          </a>

          <a href="#contato">
            Contato
          </a>
        </div>

        <div className="footer-col">
          <h4>Contato</h4>

          <a
            href="https://wa.me/5585999999999"
            target="_blank"
            rel="noreferrer"
          >
            📱 WhatsApp
          </a>

          <a
            href="https://instagram.com/adoteamor"
            target="_blank"
            rel="noreferrer"
          >
            📸 Instagram
          </a>

          <a href="mailto:contato@adoteamor.com">
            📧 Email
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Adote Amor. Todos os direitos reservados. Feito por Maycon Thiago
        </p>

        <span>
          Toda adoção é um recomeço ❤️
        </span>
      </div>

    </footer>
  );
}

export default Footer;