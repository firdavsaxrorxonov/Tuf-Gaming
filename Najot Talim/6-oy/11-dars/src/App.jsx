import React, { createContext, useContext } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'


export const ThemeContext = createContext()
export const LanguageContext = createContext()

function App() {
  const [theme, setTheme] = useContext('light')
  const [language, setLanguage] = useContext('uz')
  return (
    <div>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <LanguageContext.Provider value={{ language, setLanguage }}>
          <Routes>
            <Route path='/' element={<Home />} />
          </Routes>
        </LanguageContext.Provider>
      </ThemeContext.Provider>
    </div>
  )
}

export default App