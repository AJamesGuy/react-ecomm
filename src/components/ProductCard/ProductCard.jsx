import "./ProductCard.css"
import AddToCart from "../AddToCart"
import { useNavigate } from "react-router-dom"
import RatingStars from "../RatingStars"

const ProductCard = ({product}) => {

  const navigate = useNavigate();

  return (
    <div className="product-card" onClick={() => navigate(`/products/${product?.id}`)}>
      <img src={product?.thumbnail} />
      <h3 key={product?.id}>{product?.title}</h3>
      <h4>{product?.brand}</h4>
      <RatingStars rating={product.rating} />
      <p>Price: ${product?.price}</p>
      <AddToCart product={product}/>
    </div>
  )
}

export default ProductCard