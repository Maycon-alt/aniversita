import { useState } from "react";

import animais from "../data/animais";
import AnimalCard from "../components/AnimalCard";
import AnimalModal from "../components/AnimalModal";

function Catalogo() {
  const [animalSelecionado, setAnimalSelecionado] =
    useState(null);

  return (
    <section id="animais" className="section">
      <h2>Animais Disponíveis</h2>

      <div className="grid">
        {animais.map((animal) => (
          <AnimalCard
            key={animal.id}
            animal={animal}
            abrirModal={setAnimalSelecionado}
          />
        ))}
      </div>

      <AnimalModal
        animal={animalSelecionado}
        fecharModal={() =>
          setAnimalSelecionado(null)
        }
      />
    </section>
  );
}

export default Catalogo;