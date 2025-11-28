import React from "react";
import { Link, Outlet } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const AppLayout = () => {
  const colors = {
    primary: "#a77ca0", // pastel lavender
    secondary: "#cce7f7", // pastel blue
    accent: "#f4b6c2", // blush pink
    text: "#4a4a4a", // soft charcoal
    white: "#ffffff",
  };

  return (
    <div style={{ fontFamily: "'Playfair Display', serif" }}>
      {/* 🌸 Navbar */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: colors.white,
          padding: "15px 40px",
          borderBottom: "1px solid rgba(167, 124, 160, 0.2)",
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Logo */}
          <Link
            to="/"
            className="navbar-brand fw-bold"
            style={{
              color: colors.primary,
              fontSize: "1.8rem",
              letterSpacing: "2px",
            }}
          >
            Venera
          </Link>

          {/* Links */}
          <div className="d-flex gap-4">
            {["Home", "Shop", "Contact"].map((link, i) => (
              <Link
                key={i}
                to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                className="text-decoration-none"
                style={{
                  color: colors.text,
                  fontSize: "1rem",
                  fontWeight: "500",
                  transition: "all 0.3s ease",
                }}
                onMouseOver={(e) => (e.target.style.color = colors.accent)}
                onMouseOut={(e) => (e.target.style.color = colors.text)}
              >
                {link}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* 🌸 Pages will render here */}
      <Outlet />

      {/* 🌸 Footer */}
      <footer
        style={{
          background: colors.primary,
          color: colors.white,
          padding: "50px 0",
          textAlign: "center",
        }}
      >
        <h2
          className="fw-bold mb-3"
          style={{ letterSpacing: "3px", color: colors.white }}
        >
          Venera Fragrance
        </h2>
        <p
          className="mb-4"
          style={{ fontStyle: "italic", opacity: "0.9", fontSize: "15px" }}
        >
          Elegance in every drop ✨
        </p>

        {/* Links */}
        <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
          <Link to="/" className="text-decoration-none" style={{ color: colors.white }}>
            Home
          </Link>
          <Link to="/shop" className="text-decoration-none" style={{ color: colors.white }}>
            Shop
          </Link>
          <Link to="/contact" className="text-decoration-none" style={{ color: colors.white }}>
            Contact
          </Link>
        </div>

        {/* Social Media */}
        <div className="d-flex justify-content-center gap-3 mb-4">
          <a href="#" className="fs-5" style={{ color: colors.white }}>
            <FaInstagram />
          </a>
          <a href="#" className="fs-5" style={{ color: colors.white }}>
            <FaFacebookF />
          </a>
          <a href="#" className="fs-5" style={{ color: colors.white }}>
            <FaTwitter />
          </a>
          <a href="#" className="fs-5" style={{ color: colors.white }}>
            <FaYoutube />
          </a>
        </div>

        <p style={{ fontSize: "14px", opacity: "0.8" }}>
          © {new Date().getFullYear()} Venera Fragrance | Crafted with passion 💜
        </p>
      </footer>
    </div>
  );
};

export default AppLayout;
