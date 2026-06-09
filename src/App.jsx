import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import Sobre from "./sections/Sobre";
import ComoFunciona from "./sections/ComoFunciona";
import Catalogo from "./sections/Catalogo";
import Contato from "./sections/Contato";
import Impacto from "./sections/Impacto";
import Footer from "./sections/Footer";
import "./App.css";


function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Sobre />
      <ComoFunciona />
      <Impacto/>
      <Catalogo />
      <Contato />
      <Footer/>
    </>
  );
}

export default App;