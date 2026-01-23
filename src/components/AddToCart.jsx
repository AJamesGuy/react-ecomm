import { useCart } from "../contexts/CartContext"

const AddToCart = ({product}) => {

  const {addToCart} = useCart()

  //Logic to add a product to cart

  return (
    <button onClick={() => addToCart(product)}>AddToCart</button>
  )
}

export default AddToCart