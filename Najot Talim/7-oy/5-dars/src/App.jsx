import React from 'react'
import useCartStore from './store/creatCartStore'

function App() {
  const { cart, add, remove, edit, clear } = useCartStore()


  function handleAddToCart() {
    let obj = {
      id: Date.now(),
      name: 'Kitob',
      price: 23
    }
    add(obj)
  }
  return (
    <div>
      <button onClick={handleAddToCart}>add to cart</button>
      <button onClick={clear}>clear</button>

      {
        cart.length > 0 && cart.map((item, index) => {
          return (
            <div key={index}>
              <h3>{item.name}</h3>
              <h3>{item.price}</h3>
            </div>
          )
        })
      }
    </div>
  )
}

export default App