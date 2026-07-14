import { useState } from "react";

function Exercicio1() {
  const [contador, setContador] = useState(0);

  function aumentar() {
    setContador(contador + 1);
  }

  function diminuir() {
    if (contador > 0) {
      setContador(contador - 1);
    }
  }

  function resetar() {
    setContador(0);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contador</h1>

      <h2>{contador}</h2>

      <button onClick={aumentar}>+</button>

      <button onClick={diminuir} style={{ marginLeft: "10px" }}>
        -
      </button>

      <button onClick={resetar} style={{ marginLeft: "10px" }}>
        Reset
      </button>
    </div>
  );
}

export default Exercicio1;