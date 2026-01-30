import React from 'react'

const ChangeMessageState = ({ handleMessage }) => {

    const messages = ["oi", "olá", "oi, tudo bem?"]

  return (
    <div>
        <button onAuxClick={() => handleMessage(messages[0])}>1</button>
        <button onAuxClick={() => handleMessage(messages[1])}>2</button>
        <button onAuxClick={() => handleMessage(messages[2])}>3</button>
    </div>
  )
}

export default ChangeMessageState;