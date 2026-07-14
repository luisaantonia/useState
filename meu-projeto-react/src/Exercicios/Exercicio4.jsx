import { useState } from "react";

function Exercicio4() {
  const [temaClaro, setTemaClaro] = useState(true);

  function trocarTema() {
    setTemaClaro(!temaClaro);
  }

  return (
    <div
      style={{
        backgroundColor: temaClaro ? "white" : "#222",
        color: temaClaro ? "black" : "white",
        minHeight: "100vh",
        textAlign: "center",
        paddingTop: "60px",
      }}
    >
      <h1>{temaClaro ? "Tema Claro" : "Tema Escuro"}</h1>

      <button onClick={trocarTema}>
        Trocar Tema
      </button>
    </div>
  );
}

export default Exercicio4;