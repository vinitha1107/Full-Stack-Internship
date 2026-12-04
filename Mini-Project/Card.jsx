
function Card(props) {
  return (
    <div className="blog-card">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <button onClick={props.onReadMore}>
        Read More
      </button>
    </div>
  )
}

export default Card
