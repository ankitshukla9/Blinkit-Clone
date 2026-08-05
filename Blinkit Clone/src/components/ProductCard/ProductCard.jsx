import "./ProductCard.css";

function ProductCard(props) {
  return (
    <div className="product-card">

      <img src={props.image} alt={props.title} />

      <span className="time">
        {props.time}
      </span>

      <h4>{props.title}</h4>

      <p>{props.weight}</p>

      <div className="price-box">

        <span>₹{props.price}</span>

        <button>ADD</button>

      </div>

    </div>
  );
}

export default ProductCard;