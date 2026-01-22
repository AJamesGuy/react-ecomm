import "./ProductCard.css"
import AddToCart from "../AddToCart"

const ProductCard = ({product}) => {
  return (
    <div className="product-card">
      <img src={product?.thumbnail} />
      <h3 key={product?.id}>{product?.title}</h3>
      <h4>{product?.brand}</h4>
      <p>Price: ${product?.price} - Rating: {product?.rating}/5</p>
      <AddToCart product={product}/>
    </div>
  )
}

export default ProductCard