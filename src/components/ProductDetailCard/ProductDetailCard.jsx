import "./ProductDetailCard.css"
import AddToCart from "../AddToCart"

const ProductDetailCard = ({product}) => {
  // potentially add a carousel
  return (
    <div className="container">
      <img src={product.thumbnail} alt={product.title} />
      <div className="info-box">
        <h2>{product.title}</h2>
        <h4>{product.brand}</h4>
        <hr />
        <p>Price: {product.price}</p>
        <p>Rated: {product.rating}</p>
        <p>Stock: {product.availabilityStatus}</p>
        <p>Description:</p>
        <p>{product.description}</p>
        <AddToCart product={product} />
      </div>
    </div>
  )
}

export default ProductDetailCard