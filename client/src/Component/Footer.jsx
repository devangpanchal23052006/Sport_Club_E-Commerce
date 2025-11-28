import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="container-fluid mt-5"
      style={{
        background: "linear-gradient(180deg, #cce7f7, #eaf6fb)",
        color: "#2f4f60",
        padding: "50px 0",
        borderTop: "1px solid #b5d9ec",
        fontFamily: "serif",
        boxShadow: "0px -2px 10px rgba(0,0,0,0.05)",
      }}
        
    >
      <div className="container text-center">
        <h2
          className="fw-bold mb-3"
          style={{ letterSpacing: "3px", color: "#2a506d" }}
        >
          Sport-club 🏋️‍♂️
        </h2>
        <p
          className="mb-4"
          style={{
            fontStyle: "italic",
            opacity: "0.9",
            fontSize: "15px",
            color: "#476d85",
          }}
        >
          Elegance in every drop ✨
        </p>

        {/* Footer Links */}
        <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
          <Link
            to="/"
            className="text-decoration-none"
            style={{ color: "#365a73", fontWeight: "500" }}
          >
            Home
          </Link>
          <Link
            to="/shop"
            className="text-decoration-none"
            style={{ color: "#365a73", fontWeight: "500" }}
          >
            Shop
          </Link>
          <Link
            to="/contact"
            className="text-decoration-none"
            style={{ color: "#365a73", fontWeight: "500" }}
          >
            Contact
          </Link>
        </div>

        {/* Social Media Icons */}
        <div className="d-flex justify-content-center gap-3 mb-4">
          <a href="#" className="fs-5" style={{ color: "#2a506d" }}>
            <FaInstagram />
          </a>
          <a href="#" className="fs-5" style={{ color: "#2a506d" }}>
            <FaFacebookF />
          </a>
          <a href="#" className="fs-5" style={{ color: "#2a506d" }}>
            <FaTwitter />
          </a>
          <a href="#" className="fs-5" style={{ color: "#2a506d" }}>
            <FaYoutube />
          </a>
        </div>

        <p style={{ fontSize: "14px", opacity: "0.7", color: "#2f4f60" }}>
          © {new Date().getFullYear()} Sport club | Crafted with passion
          💙
        </p>
      </div>
    </footer>
  );
};

export default Footer;


