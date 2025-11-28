import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const mainColor = "#a77ca0"; // brand lavender color
  const hoverColor = "#d09ca9"; // soft blush hover
  const textColor = "#5a4d52"; // muted text
  const bgColor = "#fffafc"; // pastel background
  const buttonBg = "#cce7f7"; // pastel blue button

  const [cartCount, setCartCount] = useState(0);

  // Fetch cart count
  // useEffect(() => {
  //   const uid = localStorage.getItem("id");
  //   if (!uid) return;

  //   fetch("http://localhost:4000/cartCount", {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ uid }),
  //   })
  //     .then((res) => res.json())
  //     .then((data) => setCartCount(data.count))
  //     .catch((err) => console.error(err));
  // }, []);

  // Nav Links
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Product", path: "/product" },
    { name: "About", path: "/about" },
    { name: "Shop", path: "/shop" },
    { name: "Contact", path: "/contact" },
    { name: "Order", path: "/order" }, // ✅ Added Orders link
  ];

  return (
    <nav
      // className="navbar navbar-expand-lg"
      // style={{
      //   background: bgColor,
      //   padding: "15px 40px",
      //   borderBottom: "1px solid rgba(167, 124, 160, 0.2)",
      //   fontFamily: "'Playfair Display', serif",
      //   boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      // }}
      className="navbar navbar-expand-lg sticky-top"
      style={{
        background: bgColor,
        padding: "15px 40px",
        borderBottom: "1px solid rgba(167, 124, 160, 0.2)",
        fontFamily: "'Playfair Display', serif",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
        zIndex: 1000, // ensures it stays above other content
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Logo */}
        <NavLink
          className="navbar-brand fw-bold"
          to="/"
          style={{
            color: mainColor,
            fontSize: "1.8rem",
            letterSpacing: "2px",
          }}
        >
          Sport-club 🏋️‍♂️
        </NavLink>

        {/* Nav Links */}
        <div className="d-flex gap-3 align-items-center">
          {navLinks.map((link, i) => (
            <NavLink
              key={i}
              to={link.path}
              className={({ isActive }) =>
                "text-decoration-none px-3 py-2 rounded-pill " +
                (isActive ? "fw-bold" : "")
              }
              style={({ isActive }) => ({
                color: isActive ? "#fff" : textColor,
                background: isActive ? mainColor : "transparent",
                fontSize: "0.95rem",
                fontWeight: isActive ? "700" : "500",
                transition: "all 0.3s ease",
              })}
              onMouseOver={(e) => {
                if (!e.target.classList.contains("fw-bold")) {
                  e.target.style.color = hoverColor;
                  e.target.style.transform = "translateY(-2px)";
                }
              }}
              onMouseOut={(e) => {
                if (!e.target.classList.contains("fw-bold")) {
                  e.target.style.color = textColor;
                  e.target.style.transform = "translateY(0)";
                }
              }}
            >
              {link.name}
            </NavLink>
          ))}

          {/* Cart Icon */}
          <NavLink
            to="/cart"
            className="position-relative text-decoration-none"
            style={{
              fontSize: "1.3rem",
              color: mainColor,
            }}
          >
            🛒
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-10px",
                  background: "red",
                  color: "#fff",
                  borderRadius: "50%",
                  padding: "2px 6px",
                  fontSize: "0.75rem",
                  fontWeight: "600",
                }}
              >
                {cartCount}
              </span>
            )}
          </NavLink>

          {/* Sign Up Button */}
          <NavLink
            to="/signup"
            style={{
              background: buttonBg,
              color: mainColor,
              padding: "8px 18px",
              borderRadius: "20px",
              fontSize: "0.95rem",
              fontWeight: "600",
              textDecoration: "none",
              boxShadow: "0 3px 10px rgba(0,0,0,0.08)",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => {
              e.target.style.background = hoverColor;
              e.target.style.color = "#fff";
              e.target.style.transform = "translateY(-3px)";
            }}
            onMouseOut={(e) => {
              e.target.style.background = buttonBg;
              e.target.style.color = mainColor;
              e.target.style.transform = "translateY(0)";
            }}
          >
            Sign Up
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
