import { useState } from "react";

function Exercicio2() {
  const [curtidas, setCurtidas] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button
        onClick={() => setCurtidas(curtidas + 1)}
        style={{
          fontSize: "20px",
          color: curtidas >= 100 ? "red" : "black",
        }}
      >
         Curtidas: {curtidas}
      </button>
    </div>
  );
}

export default Exercicio2;