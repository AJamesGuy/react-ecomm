import './CartItemCard.css'
const CartItemCard = ({product}) => {
  return (
    <div className='cartItemCard'>
      <div className="left">
        <img src={product.thumbnail} alt={product.title} />
        <div className="card-info">
          <h4>{product.title}</h4>
          <p>Brand: {product.brand}</p>
          <p>Price: {product.price}</p>
        </div>
      </div>
      <div className="right">
        <p>qty: {product.quantity}</p>
      </div>
    </div>
  )
}

export default CartItemCard