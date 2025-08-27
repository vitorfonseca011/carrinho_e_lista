import { useState } from "react"
import "./ListaSimples.css";

function ListaSimples() {
  //Crie um estado para armazenar o texto que será digitado
  const [texto, setTexto] = useState("")

  //Crie um estado para armazenar a lista de itens
  const [itens, setItens] = useState([])

  //Crie uma funcao para adicionar item na lista
  function AdicionarItem() {
    if (texto.trim() === "") return
    setItens([...itens, texto])
    setTexto("")  
  }

  //A função abaixo remove um item da lista
  function removerItem(indice) {
    setItens(itens.filter((_, i) => i !== indice));
  }


  function aoPressionarEnter(e) {
    if (e.key === "Enter") AdicionarItem();
  }

  return (
    <div className="lista-container">
      <h2>Minha Lista</h2>

      <div className="input-area">
        <input
          type="text"
          placeholder="Digite algo..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={aoPressionarEnter}
        />
        <button onClick={AdicionarItem}>Adicionar</button>
      </div>

      <ul className="lista">
        {itens.map((item, index) => (
          <li key={index} className="lista-item">
            <span>{item}</span>
            <button
              className="remover"
              onClick={() => removerItem(index)}
              aria-label={`Remover ${item}`}
              title="Remover"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>

      {itens.length === 0 && (
        <p className="vazio">Nenhum item ainda. Adicione o primeiro! ✨</p>
      )}
    </div>
  );
}


export default ListaSimples;