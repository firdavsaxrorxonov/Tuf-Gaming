import React from 'react'
function Card(props) {
    const { Name, Year, Horsepowerd, Origin } = props.data

    return (
        <div>
            <h3>{Name}</h3>
            <h3>{Year}</h3>
            <h3>{Horsepowerd}</h3>
            <h3>{Origin}</h3>
        </div>
    )
}

export default Card