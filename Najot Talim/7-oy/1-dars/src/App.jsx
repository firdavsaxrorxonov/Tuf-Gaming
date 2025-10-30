import React, { createContext, useEffect, useState } from 'react'
import Header from './components/Header'

export const ThemeContext = createContext()

function App() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    if (theme == 'light') {
      document.body.classList.remove('dark')
      document.body.classList.add('light')
    } else {
      document.body.classList.add('dark')
      document.body.classList.remove('light')
    }
  }, [theme])
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Header />

      <h3 className='text-black dark:text-white'>Hello</h3>
    </ThemeContext.Provider>
  )
}

export default App