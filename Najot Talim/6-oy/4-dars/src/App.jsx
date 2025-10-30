import React, { useState } from 'react'

function App() {

  // const [cars, setCars] = useState(['Mercedes', 'Tesla', 'Toyota'])


  // function handeleIncrement() {
  //   let copied = [...cars];
  //   copied.push('KIA');
  //   setCars(copied)
  // }

const [username, Setusername] = useState('')
const [age, setAge] = useState(1)
const [password, setPassword] = useState('')
const [nationality, setNationality] = useState('uzbek')
const [description, setDescription] = useState('')


function handleSubmit(event) {
  event.preventDefault();
  let user = {
    username: username,
    age: age,
    description: description,
    password: password,
    nationality: nationality,
  }

  setPassword('')
  Setusername('')
  setDescription('')
  setNationality('uzbek')
  console.log(user);

}


  return (
    <div>


      {/* <ul>
        {
          cars.length > 0 && cars.map((car, index) => {
            return <li key={index}>{car}</li>
          })
        }
      </ul> */}


      <form onSubmit={handleSubmit}>
          <input onChange={(e) => {Setusername(e.target.value)}} type="text" placeholder='Username...' value={username} />
          <input  onChange={(e) => {setAge(e.target.value)}} type="number" placeholder='Age...' value={age} />
          <input onChange={(e) => {setPassword(e.target.value)}} type="password" placeholder='Password...' value={password} />
          <select onChange={(e) => {setNationality(e.target.value)}} value={nationality}>
            <option value="uzbek">uzbek</option>
            <option value="english">english</option>
            <option value="russian">russian</option>
          </select>


          <textarea onChange={(e) => {setDescription(e.target.value)}} value={description}></textarea>

          <button>Save</button>
      </form>


    </div>
  )
}

export default App