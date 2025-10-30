import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { increment, decrement } from './store/counterSlice'

function App() {

  const counter = useSelector(state => state.counter)

  const dispatch = useDispatch()
  function handleIncrement() {
    dispatch(increment(5))
  }
  return (
    <div>
      <h3>{counter.value}</h3>

      <button onClick={handleIncrement}>increment</button>
    </div>
  )
}

export default App