import Pagination from '@mui/material/Pagination';
import axios from 'axios';
import React, { useEffect, useState } from 'react';

function App() {
  const [comments, setComments] = useState([]);
  const [current, setCurrent] = useState(1);
  const [limit, setLimit] = useState(2)

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/comments?_page=${current}&_limit=${limit}`)
      .then(response => {
        if (response.status == 200) {
          setComments(response.data)
        }
      })
  }, [current, limit])

  function handlePaginate(event, position) {
    setCurrent(position)
  }

  return (
    <div>
      <div className="container mx-auto">
        {
          comments.length > 0 && comments.map((comment, index) => {
            return (
              <div className='p-3 border rounded-md shadow-md'>
                <h3>{comment.name}</h3>
                <h3>{comment.body}</h3>
              </div>
            );
          })
        }
      </div>
      <select value={limit} onChange={(e) => { setLimit(e.target.value) }}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>
      <Pagination onChange={handlePaginate} count={10} variant="outlined" color="primary" />
    </div>
  )
}

export default App
