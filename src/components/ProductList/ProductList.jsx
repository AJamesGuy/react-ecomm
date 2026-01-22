import "./ProductList.css"
import ProductCard from "../ProductCard/ProductCard"

const ProductList = ({products}) => {
  return (
    <div className="card-list">
      {
        products.map(product => (
          <ProductCard product={product} key={product.id}/>
        ))
      }
    </div>
  )
}

export default ProductList