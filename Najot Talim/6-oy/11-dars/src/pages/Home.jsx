import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Card from '../components/Card'

function Home() {
    // const [searchParams, setSearchParams] = useSearchParams()

    // console.log(searchParams.get('lang'));
    // console.log(searchParams.get('color'));
    // console.log(searchParams.get('count'));
    // // console.log(10, searchParams);
    // function handleSet() {
    //     setSearchParams({ theme: 'dark', price: 3000 })
    // }

    const [counter, setCounter] = useState(0)

    return (
        <div>
            {/* <button onClick={handleSet}>set</button> */}


            <h3>{counter}</h3>
            <button onClick={() => { setCounter(counter + 1) }}>Set</button>
            <Card />
        </div>
    )
}

export default Home