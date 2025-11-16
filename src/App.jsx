import { useState } from "react";

import "./App.css";
import Logo from "./components/Logo";
import Header from "./components/Header";
import ConteudoBodyInicial from "./components/ConteudoBodyInicial";
import BlocoMarcas from "./components/BlocoMarcas";
import SectionCards from "./components/SectionCards";

function App() {
  return (
    <div>
      <Header/>
      <ConteudoBodyInicial/>
      <BlocoMarcas/>
      <SectionCards/>
    </div>
  );
}

export default App;
