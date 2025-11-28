import React, { useEffect, useState } from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const Order = () => {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: "",
  });

  // Load cart from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch {
        setCart([]);
      }
    }
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Calculate total price
  const totalPrice = cart.reduce(
    (acc, item) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );
  // const handleSubmit = async (e) => {
  // e.preventDefault();

  // const response = await fetch("http://localhost:4000/login", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ email, password }),
  //   });

  //   const data = await response.json();

  //   if (response.ok) {
  //     localStorage.setItem("userId", data.id);
  //     alert("Login successful");
  //     navigate("/");
  //   } else {
  //     alert(data.message);
  //   }
  // };
const handleSubmit = async (e) => {
  e.preventDefault();

  const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (response.ok) {
      localStorage.setItem("userId", data.id);
      alert("Login successful");
      navigate("/");
    } else {
      alert(data.message);
    }
  };

  // Place order
  const handlePlaceOrder = async () => {
    const userId = localStorage.getItem("userId"); // ✅ same key as login.jsx
    if (!userId) {
      alert("Please login first!");
      return;
    }

    if (!form.name || !form.address || !form.phone) {
      alert("⚠️ Please fill all details before placing the order.");
      return;
    }

    if (cart.length === 0) {
      alert("🛒 Your cart is empty!");
      return;
    }

    try {
      for (const item of cart) {
        const response = await fetch("http://localhost:4000/placeOrder", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            uid: userId,
            pid: item._id || item.id,
            qty: item.quantity || 1,
          }),
        });

        const result = await response.json();
        if (!response.ok) console.error("Order failed:", result);
      }

      alert(`🎉 Order Placed Successfully!\nThank you, ${form.name}`);
      localStorage.setItem("cart", JSON.stringify([]));
      setCart([]);
      setForm({ name: "", address: "", phone: "" });
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong. Try again.");
    }
  };


  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h2 className="mb-4 fw-bold text-primary">📦 Checkout</h2>

        {cart.length > 0 ? (
          <>
            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {cart.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#f7f9fc",
                    padding: "16px",
                    borderRadius: "16px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                >
                  <img
                    src={
                      item.img
                        ? item.img
                        : `http://localhost:4000/uploads/${item.pimg}`
                    }
                    alt={item.pname || item.name}
                    style={{
                      width: "120px",
                      height: "120px",
                      borderRadius: "12px",
                      objectFit: "cover",
                      marginRight: "20px",
                    }}
                  />
                  <div style={{ flex: 1 }}>
                    <h5 style={{ marginBottom: "6px", color: "#6E85B7" }}>
                      {item.pname || item.name}
                    </h5>
                    <p style={{ margin: 0, fontWeight: 600 }}>
                      ₹ {item.price} × {item.quantity || 1}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Form */}
            <div className="mt-5">
              <h4 className="mb-3">📝 Delivery Details</h4>

              <div className="mb-3">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Address</label>
                <textarea
                  className="form-control"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                ></textarea>
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </div>
            </div>

            {/* Total & Button */}
            <div className="mt-4 text-end">
              <h4 className="fw-bold">Total: ₹ {totalPrice}</h4>

              <button
                className="btn btn-primary px-4 py-2 mt-2"
                style={{ borderRadius: "20px" }}
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>
            </div>
          </>
        ) : (
          <p className="fs-5 text-muted">Your cart is empty.</p>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Order;
