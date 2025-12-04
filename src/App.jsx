import { useState } from "react";
import "./App.css";
import meme1 from "./assets/meme1.png";
import meme2 from "./assets/meme2.png";

function App() {
  const frases = [
    "Si sueñas… es porque no estás despierto.",
    "Si te duele… es porque no te gusta.",
    "Si la vida te da limones… pide sal y tequila 🍋🥃",
    "No dejes para mañana… lo que puedes procrastinar hoy 🐌",
    "Tu actitud determina tu dirección.",
    "Si la vida te tumba… aprovecha y haz abdominales en el suelo 💪"
  ];

  const [frase, setFrase] = useState(frases[0]);

  const generarFrase = () => {
    const aleatoria = frases[Math.floor(Math.random() * frases.length)];
    setFrase(aleatoria);
  };

  return (
    <div>
      {/* Imágenes fuera del contenedor */}
      <img src={meme1} alt="meme izquierda" className="img-izquierda" />
      <img src={meme2} alt="meme derecha" className="img-derecha" />

      {/* Contenedor principal */}
      <div className="contenedor">
        <h1 className="titulo">🌟 Frases Motivacionales 🌟</h1>
        <p className="frase">{frase}</p>
        <button className="boton" onClick={generarFrase}>Nueva frase</button>
      </div>
    </div>
  );
}

export default App;

