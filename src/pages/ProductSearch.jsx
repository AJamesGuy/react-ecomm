import { useState, useEffect } from "react"
import ProductList from "../components/ProductList/ProductList"
const ProductSearch = ({toggleFavorite, favorites}) => {

  const [search, setSearch] = useState("");
  const [searchSubmitted, setSearchSubmitted] = useState("");
  const [products, setProducts] = useState([]);

  const handleSubmit = e => {
    e.preventDefault();
    setSearchSubmitted(search);
    setSearch(''); //clearing the input
  }

  useEffect(()=>{
    
    const fetchProducts = async () => {
      try{
        const response = await fetch(`https://dummyjson.com/products/search?q=${searchSubmitted}`);
        const productsData = await response.json();
        setProducts(productsData.products);
      } catch (err) {
        console.error(err);
      }
    }

    fetchProducts()

  },[searchSubmitted]);

  return (
    <div>
      <h1>Search</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} />
        <button type="submit">Search</button>
      </form>
      <ProductList products={products} toggleFavorite={toggleFavorite} favorites={favorites}/>
    </div>
  )
}

export default ProductSearch