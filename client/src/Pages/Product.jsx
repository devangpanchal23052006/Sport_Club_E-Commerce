import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import { Link } from "react-router-dom";
import Footer from "../Component/Footer";

const ProductPage = ({ cart, setCart }) => {
  const [products, setProducts] = useState([]);

  // Fetch all products
  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:4000/getProducts");
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      } else {
        console.error("Failed to fetch products");
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Handle search
  const handleSearch = async (e) => {
    const query = e.target.value.trim();
    try {
      const response = await fetch(
        `http://localhost:4000/searchProducts?query=${query}`
      );
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
      }
    } catch (error) {
      console.error("Error searching products:", error);
    }
  };

  // ✅ Add product to cart
  const addToCart = (product) => {
    const productId = product._id || product.id;

    // Check if product already exists in cart
    const existingItem = cart.find(
      (item) => item._id === productId || item.id === productId
    );

    let updatedCart;
    if (existingItem) {
      // if already in cart → increase quantity
      updatedCart = cart.map((item) =>
        item._id === productId || item.id === productId
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
    } else {
      // if new → add it with quantity = 1
      updatedCart = [...cart, { ...product, quantity: 1 }];
    }

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    alert(`${product.pname || product.name} added to cart!`);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar />
      <div className="container my-5">
        {/* 🔍 Search Bar */}
        <div className="row mb-5">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="search"
              placeholder="Search for products..."
              onChange={handleSearch}
              className="form-control border-0 border-bottom bg-light border-dark w-50"
            />
          </form>
        </div>

        {/* 🧴 Product Cards */}
        <div className="row">
          {products.map((product) => (
            <div key={product._id || product.id} className="col-md-4 mb-4">
              <div className="card h-100 text-center shadow-sm">
                <Link to={`/prodDetail/${product._id || product.id}`}>
                  <img
                    className="card-img-top"
                    src={
                      product.img
                        ? product.img
                        : `http://localhost:4000/uploads/${product.pimg}`
                    }
                    alt={product.pname || product.name}
                    style={{ height: "300px", objectFit: "cover" }}
                  />
                </Link>
                <div className="card-body">
                  <h5 className="card-title fs-3 text-capitalize">
                    {product.pname || product.name}
                  </h5>
                  <p className="card-text">
                    <span className="text-dark fw-bold fs-5">
                      ₹ {product.price}
                    </span>
                    <br />
                    <Link
                      to={`/prodDetail/${product._id || product.id}`}
                      className="btn btn-outline-dark fs-6 mt-2 me-2"
                    >
                      Get More Info
                    </Link>
                    <button
                      className="btn btn-dark fs-6 mt-2"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductPage;





