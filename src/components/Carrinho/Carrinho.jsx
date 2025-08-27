import { useState } from 'react';
import "./Carrinho.css";

export default function Carrinho() {
  //crie um estado para armazenar a quantidade de itens no carrinho
  const [quantidade, setQuantidade] = useState(0)

  //Crie uma função para adicionar um item ao carrinho
  function adicionar() {
    setQuantidade(quantidade + 1);
  }

  //Crie uma função para remover um item ao carrinho validando para não deixar ficar negativo
  function remover() {
    if (quantidade > 0) {
      setQuantidade(quantidade - 1);
    }
  }


  return (
    <div className="carrinho-container">
      <span className="icone">🛒</span>
      <div className="controle">
        <button className="btn" onClick={remover}>−</button>
        <span className="valor">{quantidade}</span>
        <button className="btn" onClick={adicionar}>+</button>
      </div>
    </div>
  );
}
