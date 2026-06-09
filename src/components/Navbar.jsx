import { useState } from "react";

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        🐾 Adote Amor
      </div>

      <button
        className="menu-btn"
        onClick={() => setMenuAberto(!menuAberto)}
      >
        ☰
      </button>

      <div
        className={`nav-links ${
          menuAberto ? "ativo" : ""
        }`}
      >
        <a href="#sobre">Sobre</a>

        <a href="#como-funciona">
          Como Funciona
        </a>

        <a href="#impacto">
          Impacto
        </a>

        <a href="#animais">
          Animais
        </a>

        <a href="#contato">
          Contato
        </a>

        <a
          href="#animais"
          className="nav-btn"
        >
          Adotar
        </a>
      </div>
    </nav>
  );
}

export default Navbar;