import React, { useEffect, useState } from 'react'
import './App.css'
import AxiosApi from './components/axiosApi/AxiosApi'

function App() {
    const [counter1, setCounter1] = useState(0)
    const [counter2, setCounter2] = useState(0)
    const [counter3, setCounter3] = useState(0)

    // useEffect
    // sahifa refresh bolganda
    useEffect(function () {
        console.log("sahifa refresh boldi");
    }, [])

    // dependecy o'zgarganda
    useEffect(() => {
        console.log("counter1 va counter3 o'zgardi");
    }, [counter1, counter3])

    // istalgan state o'zgarganda
    useEffect(function () {
        console.log("qaysidir state o'zgardi");

    })


    return (
        <div>
            <h3>{counter1}</h3>
            <h3>{counter2}</h3>
            <h3>{counter3}</h3>

            <button onClick={() => { setCounter1(counter1 + 1) }}>counter1</button>
            <button onClick={() => { setCounter2(counter2 + 1) }}>counter2</button>
            <button onClick={() => { setCounter3(counter3 + 1) }}>counter3</button>

            <AxiosApi />
        </div>
    )
}

export default App