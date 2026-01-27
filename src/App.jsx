import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import ProductSearch from "./pages/ProductSearch"
import ProductDetail from "./pages/ProductDetail"
import Cart from "./pages/Cart/Cart"
import Favorites from "./pages/Favorites"
import Checkout from "./pages/Checkout"
import Navbar from "./components/Navbar/Navbar"
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/search" element={<ProductSearch />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products/:id" element={<ProductDetail/>}/>
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  )
}

export default App
