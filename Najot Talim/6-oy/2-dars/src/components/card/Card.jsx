import './Card.css'

function Card(props) {
    return (
        <div className="card-wrapper">
            <img src={props.image} alt="" height={300} />
            <h3>{props.title}</h3>
            <p>{props.desc}</p>
        </div>
    )
}

export default Card