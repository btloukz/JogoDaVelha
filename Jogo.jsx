import { useState } from "react"
import Casa from "./Casa"

export default function Jogo(props) {

  const [tabuleiro, setTabuleiro] = useState(["","","","","","","","",""])
  const [vez, setVez] = useState("X")
  const [vencedor, setVencedor] = useState("")

  function jogar(pos){
    if(tabuleiro[pos] !== "" || vencedor) return

    const novoTabuleiro = [...tabuleiro]
    novoTabuleiro[pos] = vez
    setTabuleiro(novoTabuleiro)

    if(verificaGanhador(novoTabuleiro)){
      setVencedor(vez)
    } else {
      setVez(vez === "X" ? "O" : "X")
    }
  }

  function verificaGanhador(t){
    // Linhas
    if(t[0] && t[0] === t[1] && t[1] === t[2]) return true
    if(t[3] && t[3] === t[4] && t[4] === t[5]) return true
    if(t[6] && t[6] === t[7] && t[7] === t[8]) return true

    // Colunas
    if(t[0] && t[0] === t[3] && t[3] === t[6]) return true
    if(t[1] && t[1] === t[4] && t[4] === t[7]) return true
    if(t[2] && t[2] === t[5] && t[5] === t[8]) return true

    // Diagonais
    if(t[0] && t[0] === t[4] && t[4] === t[8]) return true
    if(t[2] && t[2] === t[4] && t[4] === t[6]) return true

    return false
  }

  function reiniciar(){
    setTabuleiro(["","","","","","","","",""])
    setVez("X")
    setVencedor("")
  }

  return (
  <div style={{ textAlign: "center" }}>
    <h2>Jogo da Velha</h2>
    <h3>{vencedor ? `Vencedor: ${vencedor}` : `Vez de: ${vez}`}</h3>

    <div
      style={{
        width: "132px",               // largura mais compacta
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: "2px",
        justifyContent: "center",
        margin: "auto"
      }}
    >
      {tabuleiro.map((valor, i) => (
        <Casa key={i} valor={valor} clicar={() => jogar(i)} />
      ))}
    </div>

    <button onClick={reiniciar} style={{ marginTop: "8px" }}>
      Reiniciar
    </button>
  </div>
)

}
