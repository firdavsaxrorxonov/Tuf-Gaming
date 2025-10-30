import React from 'react'
import { Routes, Route, Link, NavLink, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import ErrorPage from './pages/ErrorPage'
import Details from './pages/Details'
import MainLayout from './layouts/MainLayout'

function App() {

  const navigate = useNavigate()

  function handleRedirect() {
    // navigate('/details/5')
    let fruits = ['anor', 'anjir']
    navigate('/products/6', { state: fruits })

  }

  return (
    <div>

      {/* <Link to='/'>Home</Link><br />
      <Link to='/about'>About</Link><br />
      <Link to='/contact'>Contact</Link><br /> */}

      <NavLink to='/'>Home</NavLink><br />
      <NavLink to='/about'>About</NavLink><br />
      <NavLink to='/contact'>Contact</NavLink><br />

      <button onClick={handleRedirect}>Redirect</button>

      <Routes>
        <Route path='/' element={<MainLayout><Home></Home></MainLayout>}></Route>
        <Route path='/about' element={<MainLayout><About></About></MainLayout>}></Route>
        <Route path='/contact' element={<Contact></Contact>}></Route>
        <Route path='/products/:id' element={<Details></Details>}></Route>
        <Route path='*' element={<ErrorPage></ErrorPage>}></Route>
      </Routes>
    </div>
  )
}

export default App