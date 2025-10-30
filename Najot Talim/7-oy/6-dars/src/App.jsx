import React from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'

function App() {

  const { mutate, isError, isLoading } = useMutation({
    mutationFn: (newUser) => axios.post("https://jsonplaceholder.typicode.com/todos", newUser),
    onError: (error) => {
      console.log(error);
    },
    onSuccess: () => {
      console.log('seccess');
    },
    onSettled: () => {
      console.log("So'rov tugadi (xatolik yoki muvaffaqiyat bo'lishidan qatti'y nazar)");

    },
    retry: 2,
  })

  function handleAddTodo() {
    mutate({ title: 'yangi todo' })
  }

  return (
    <div>
      <button onClick={handleAddTodo}>Add</button>
    </div>
  )
}

export default App