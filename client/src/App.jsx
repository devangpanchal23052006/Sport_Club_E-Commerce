import { useState, useEffect } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

// Pages
import Home from "./Pages/Home";
import About from "./Pages/About";
import Shop from "./Pages/Shop";
import Contact from "./Pages/Contact";
import ProductPage from "./Pages/Product";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import ProdDetails from "./Pages/ProdDetails";
import Cart from "./Pages/Cart";
import Order from "./Pages/Order"; // ✅ Import Order page

import "./style.css";

function App() {
  // Shared cart state
  const [cart, setCart] = useState(() => {
    // Load cart from localStorage if exists
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop cart={cart} setCart={setCart} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/product"
          element={<ProductPage cart={cart} setCart={setCart} />}
        />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/prodDetail/:id"
          element={<ProdDetails cart={cart} setCart={setCart} />}
        />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/order" element={<Order />} /> {/* ✅ Added Order route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;


