import React from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const products = [
  { name: "Badminton", price: 1000, desc: "A fresh and floral perfume.", img: "/p1.jpg", id: 1 },
  { name: "Cricket kit", price: 1200, desc: "Dive into a world of freshness.", img: "/p2.jpg", id: 2 },
  { name: "Basketball", price: 1500, desc: "A rich, woody scent.", img: "/p3.jpg", id: 3 },
];

const Shop = ({ cart, setCart }) => {
  const handleAddToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (!existing) {
      const newCart = [...cart, product];
      setCart(newCart);
      localStorage.setItem("cart", JSON.stringify(newCart));
      alert(`${product.name} added to cart!`);
    } else {
      alert("Product already in cart");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ maxWidth: "1200px", margin: "50px auto" }}>
        {products.map((prod) => (
          <div
            key={prod.id}
            style={{
              display: "flex",
              alignItems: "center",
              background: "#f7f9fc",
              borderRadius: "16px",
              padding: "16px",
              marginBottom: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <img
              src={prod.img}
              alt={prod.name}
              style={{
                width: "180px",
                height: "180px",
                objectFit: "cover",
                borderRadius: "12px",
                marginRight: "24px",
              }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#6E85B7" }}>{prod.name}</h3>
              <p style={{ margin: "0 0 12px 0", fontWeight: "600" }}>₹ {prod.price}</p>
              <p style={{ margin: "0 0 12px 0", color: "#5a4d52" }}>{prod.desc}</p>
              <button
                onClick={() => handleAddToCart(prod)}
                style={{
                  padding: "10px 24px",
                  borderRadius: "20px",
                  border: "none",
                  background: "#6E85B7",
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
};

export default Shop;
