import React from 'react'
import { useContext } from 'react';
import { ThemeContext } from '../App';

function Card() {
    console.log('qayta render boldi');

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
            <button onClick={handleChangeTheme}>Change Theme</button>
        </div>
    )
}

export default React.memo(Card);