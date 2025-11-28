import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const Cart = ({ cart, setCart }) => {
  const navigate = useNavigate();

  // ✅ Load cart from localStorage always on first mount
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!cart || cart.length === 0) {
      setCart(savedCart);
    } else {
      // keep both merged (if user added new items from other pages)
      const merged = [...savedCart];
      cart.forEach((item) => {
        if (!merged.find((i) => i.id === item.id || i._id === item._id)) {
          merged.push(item);
        }
      });
      localStorage.setItem("cart", JSON.stringify(merged));
      setCart(merged);
    }
  }, []); // only once on load

  // ✅ Update localStorage whenever cart changes
  useEffect(() => {
    if (cart && cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);

  // ✅ Increase quantity
  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id || item._id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    );
    setCart(updatedCart);
  };

  // ✅ Decrease quantity
  const decreaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id || item._id === id
        ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 }
        : item
    );
    setCart(updatedCart);
  };

  // ✅ Remove item
  const removeFromCart = (id) => {
    const updatedCart = cart.filter(
      (item) => item.id !== id && item._id !== id
    );
    setCart(updatedCart);
  };

  // ✅ Calculate total price
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h2 className="mb-4">🛒 Your Cart</h2>

        {!cart || cart.length === 0 ? (
          <p className="fs-5 text-muted">Your cart is empty.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {cart.map((item) => (
              <div
                key={item.id || item._id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#F7F3F1",
                  borderRadius: "16px",
                  padding: "16px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  transition: "transform 0.3s ease",
                }}
                className="cart-item"
              >
                <img
                  src={
                    item.img
                      ? item.img
                      : `http://localhost:4000/uploads/${item.pimg}`
                  }
                  alt={item.name || item.pname}
                  style={{
                    width: "160px",
                    height: "160px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    marginRight: "24px",
                    transition: "transform 0.3s ease",
                  }}
                  className="cart-img"
                />

                <div style={{ flex: 1 }}>
                  <h5 style={{ margin: "0 0 8px 0", color: "#3B2A3E" }}>
                    {item.name || item.pname}
                  </h5>
                  <p
                    style={{
                      margin: "0 0 12px 0",
                      fontWeight: "600",
                      color: "#EA9BCB",
                    }}
                  >
                    ₹ {item.price} × {item.quantity || 1} = ₹{" "}
                    {(item.price || 0) * (item.quantity || 1)}
                  </p>

                  {/* Quantity Controls */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "10px",
                    }}
                  >
                    <button
                      onClick={() => decreaseQty(item.id || item._id)}
                      className="qty-btn"
                    >
                      –
                    </button>
                    <span style={{ fontWeight: "600" }}>
                      {item.quantity || 1}
                    </span>
                    <button
                      onClick={() => increaseQty(item.id || item._id)}
                      className="qty-btn"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id || item._id)}
                    style={{
                      padding: "8px 20px",
                      borderRadius: "20px",
                      border: "none",
                      background: "#E74C3C",
                      color: "#fff",
                      cursor: "pointer",
                      fontWeight: "600",
                      transition: "0.3s ease",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.transform = "scale(1.05)")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.transform = "scale(1)")
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart && cart.length > 0 && (
          <div className="mt-4" style={{ textAlign: "right" }}>
            <h4 className="fw-bold">Total: ₹ {totalPrice}</h4>
            <button
              onClick={() => navigate("/order", { state: { cart } })}
              style={{
                padding: "10px 28px",
                borderRadius: "20px",
                border: "none",
                background: "#EA9BCB",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
                transition: "0.3s ease",
              }}
              onMouseEnter={(e) =>
                (e.target.style.background = "#3B2A3E")
              }
              onMouseLeave={(e) =>
                (e.target.style.background = "#EA9BCB")
              }
            >
              Place Order
            </button>
          </div>
        )}
      </div>
      <Footer />

      {/* ✨ Button Animation CSS */}
      <style>
        {`
          .qty-btn {
            width: 32px;
            height: 32px;
            background: #D6C3E2;
            border: none;
            border-radius: 50%;
            font-size: 18px;
            color: #3B2A3E;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .qty-btn:hover {
            background: #EA9BCB;
            color: white;
            transform: scale(1.15);
          }

          .cart-item:hover .cart-img {
            transform: scale(1.05);
          }

          .cart-item:hover {
            transform: translateY(-3px);
          }
        `}
      </style>
    </>
  );
};

export default Cart;
















