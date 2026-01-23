import { useParams } from "react-router-dom"
import { useEffect, useState } from "react";

const ProductDetail = () => {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  // const params = useParams();
  // console.log(params)
  // console.log(params.id)

  useEffect(()=>{

    const getProduct = async () => {
      try{
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if(!response.ok){
          throw new Error('ERROR '+ response);
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error(err)
      }
    }

    getProduct();

  },[]);

  return (
    <div>ProductDetail {product.title}
      {/* InClass Practice: Create a card component to display the product information in detail */}
      <ProductDetailCard product={product}/> 
    </div>
  )
}

export default ProductDetail