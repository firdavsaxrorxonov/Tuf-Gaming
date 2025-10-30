import React, { useContext } from 'react'
import { ThemeContext } from '../App'

function Header() {

    const { theme, setTheme } = useContext(ThemeContext)
    function handleChangeTheme() {
        setTheme(prev => {
            if (prev == 'light') {
                return 'dark'
            } else {
                return 'light'
            }
        })
    }
    return (
        <div>
            <h3>{theme}</h3>
            <button onClick={handleChangeTheme}>Change theme</button>
        </div>
    )
}

export default Header