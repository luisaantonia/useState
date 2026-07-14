import { useState } from "react";

function Exercicio3() {
  const [ligado, setLigado] = useState(false);

  function trocar() {
    setLigado(!ligado);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button
        onClick={trocar}
        style={{
          padding: "15px 30px",
          backgroundColor: ligado ? "green" : "gray",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        {ligado ? "Ligado" : "Desligado"}
      </button>
    </div>
  );
}

export default Exercicio3;