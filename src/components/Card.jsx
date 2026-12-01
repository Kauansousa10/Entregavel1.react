import React from "react";

function Card({ titulo, descricao }) {
  return (
    <div>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
    </div>
  );
}

export default Card;