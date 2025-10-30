import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
// import { increment } from './store/counterSlicer'
import { add, remove, edit } from './store/fruitsSlice'



function App() {
  // const counter = useSelector(state => state.counter)
  // const dispatch = useDispatch()

  // function handleIncrement() {
  //   dispatch(increment())
  // }

  const fruits = useSelector(state => state.fruits.value)
  const dispatch = useDispatch()


  function handleAdd() {
    const fruit = prompt("mava nomi")
    dispatch(add(fruit))
  }

  function handleRemove() {
    const fruit = prompt("mava nomi")
    dispatch(remove(fruit))
  }
  function handleEdit() {
    const oldName = prompt("eski nomi")
    const newName = prompt("yangi nomi")
    dispatch(edit([oldName, newName]))
  }

  return (
    <div className='w-full mx-auto flex flex-col gap-4 p-12'>
      {/* <h3 className={`text-6xl text-center ${counter.value > 5 ? 'text-red-500' : ''}`}>{counter.value}</h3>
      <button
        className='text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg cursor-pointer block mx-auto'
        onClick={handleIncrement}
      >
        Increment
      </button> */}

      <ul>
        {
          fruits.length > 0 && fruits.map(function (fruit, index) {
            return <li key={index}>{fruit}</li>
          })
        }
      </ul>

      <button onClick={handleAdd}>meva qoshish</button>
      <button onClick={handleRemove}>meva ochirish</button>
      <button onClick={handleEdit}>meva ozgartirish</button>
    </div>
  )
}

export default App
