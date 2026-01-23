import { createContext, useContext, useState, useEffect } from "react";

//Step 1
//Create the cart context
const CartContext = createContext();

// Step 2
// create hook to consume/use our context
export const useCart = () => {
  const context = useContext(CartContext);
  return context;
};

// Step 3
export const CartProvider = ({children}) => {

  const [total, setTotal] = useState(0)
  const [cartItems, setCartItems] = useState(() => {
    const storedCart = localStorage.getItem('my-cart');
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // Store cart changes to local storage when their made
  useEffect(()=>{
    localStorage.setItem("my-cart", JSON.stringify(cartItems))
  },[cartItems]);

  const addToCart = (product) => {
    // see if item already exists in the list
    const existingItem = cartItems.find(item => item.id === product.id);
    setTotal(prevTotal => prevTotal + product.price);
    // If so update the quantity of just that item
    if (existingItem) {
      const newCart = cartItems.map(item => { //going through the cart objects
        if (item.id === product.id){ //once we find the item we are adding to
          return {...item, quantity: item.quantity + 1 }; //increment the quantity
        } else {
          return item;
        }
      });

      setCartItems(newCart);
    }
    // else add new item to the list with Qty of 1
    else {
      const newItem = {
        title: product.title,
        id: product.id,
        price: product.price,
        quantity: 1,
        brand: product.brand,
        thumbnail: product.thumbnail,
        availabilityStatus: product.availabilityStatus
      }
      setCartItems(prevItems => [...prevItems, newItem]);
    }
  }


  const value = {
    cartItems,
    addToCart,
    total
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}