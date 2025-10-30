import React from 'react'
import Card from './components/Card'
import cars from './assets/data.json'
import Button from './components/Button'
function App() {

  function handleClick(arg) {
    alert(arg)
  }

  let age = 20

  let fruits = ['olma', 'anjir', 'nok', 'behi']

  return (
    <div>
      <div>
        <Button />

        {
          age > 18 ? <p>18dan katta</p> : <p>18dan kattta emas</p>
        }


        <ul>
          {
            fruits.length > 0 && fruits.map((element, index) => {
              return <li key={index}>{element}</li>
            })
          }
        </ul>


        <button onClick={() => { handleClick('ok tugma bosildi') }}>Ok</button>

        <ul>
          {
            cars.length > 0 && cars.map((car, index) => {
              return <Card data={car} key={index}></Card>
            })
          }
        </ul>
      </div>
    </div>
  )
}

export default App