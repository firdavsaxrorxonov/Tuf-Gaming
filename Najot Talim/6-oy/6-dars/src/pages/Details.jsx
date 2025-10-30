import React from 'react'
import { useLocation, useParams } from 'react-router-dom'

function Details() {
    const params = useParams()
    const location = useLocation()
    console.log(7, location.state);


    return (
        <div>
            <h3>{params.id}</h3>
        </div>
    )
}

export default Details