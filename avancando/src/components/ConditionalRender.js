import { useState } from "react"

const ConditionalRender = () => {

    const [x] = useState(true);

    const [name, setName] = useState("João")

  return (
  <div>
    <h1>Isso será exibido?</h1>
    {x && <p>Se X for true, sim!</p>}
    {!x && <p>Agora X é falso</p>}
    <h1>If ternário</h1>
    {name === "João" ? (
     <div>
        <p>O nome é João</p>
     </div>
    ) : (
        <div>
            <p>Nome não encontrado</p>
        </div>
    )}
    <button onAuxClick={() => setName("João")}>Clique aqui</button>
  </div>
  )
}

export default ConditionalRender