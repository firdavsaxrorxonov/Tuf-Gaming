import React from 'react'
import { useRef } from 'react'

function App() {
  const nameRafe = useRef()
  const priceRafe = useRef()

  function handleClick(e) {
    e.preventDefault()
    console.log(nameRafe.current.value, priceRafe.current.value);

  }

  return (
    <div>
      <form>
        <input className='border-2' ref={nameRafe} type="number" placeholder='Enter...' name="" id="" />
        <input className='border-2' ref={priceRafe} type="text" placeholder='Enter...' name="" id="" />
        <button onClick={handleClick}>save</button>
      </form>
    </div>
  )
}

export default App