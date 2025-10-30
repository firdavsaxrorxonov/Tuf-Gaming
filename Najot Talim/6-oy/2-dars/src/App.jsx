import React from 'react'
import Card from './components/card/Card'
function App() {
  return (
    <div>
      <Card
        image='https://picsum.photos/id/237/200/300'
        title='Salom'
        desc='Qalesan'
      />
      <Card
        image='https://picsum.photos/id/227/200/300'
        title='Hello'
        desc='World'
      />
    </div>
  )
}

export default App