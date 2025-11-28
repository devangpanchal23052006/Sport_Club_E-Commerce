import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";

const ProdDetails = () => {
  const [data, setData] = useState({});
  const [inCart, setInCart] = useState(false);
  const { id } = useParams();
  const uid = localStorage.getItem("id");

  // Fetch product details
  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:4000/getProducts/${id}`);
      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error(err);
    }
  };

  // Check if product is in cart
  const checkCart = async () => {
    if (!uid) return;
    try {
      const response = await fetch(
        `http://localhost:4000/checkCart/${uid}/${id}`
      );
      const result = await response.json();
      setInCart(result.inCart);
    } catch (err) {
      console.error(err);
    }
  };

  // Add to cart
  const handleSubmit = async () => {
    if (!uid) {
      alert("Please login to add products to cart");
      return;
    }
    try {
      const response = await fetch("http://localhost:4000/addToCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pid: id, uid }),
      });
      const result = await response.json();
      alert(result.message);
      setInCart(true);
    } catch (err) {
      console.error(err);
      alert("Error adding product to cart");
    }
  };

  useEffect(() => {
    fetchData();
    checkCart();
  }, [id]);

  // Shimmer text effect
  const shimmerStyle = {
    background: "linear-gradient(90deg, #fff, #ffe6f6, #fff)",
    backgroundSize: "200% auto",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    animation: "shine 3s linear infinite",
  };

  return (
    <>
      <Navbar />
      <div className="container-fluid">
        <hr />
      </div>

      <div className="container">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link className="fs-5" to="/" style={{ color: "#3B2A3E" }}>
                Home
              </Link>
            </li>
            <li
              className="breadcrumb-item active fs-5"
              aria-current="page"
              style={{ color: "#3B2A3E" }}
            >
              Product Details
            </li>
          </ol>
        </nav>

        <div className="row align-items-center">
          {/* Image with hover effect */}
          <div className="col-md-6 text-center">
            <div className="img-container">
              <img
                src={`http://localhost:4000/uploads/${data.pimg}`}
                alt={data.pname}
                className="perfume-image"
              />
            </div>
          </div>

          {/* Product details */}
          <div className="col-md-6">
            <h2 className="text-capitalize" style={{ color: "#000" }}>
              Product Name: {data.pname}
            </h2>
            <hr />

            <div
              className="card w-75 p-4 shadow-sm"
              style={{
                backgroundColor: "#F7F3F1",
                border: "none",
                borderRadius: "20px",
              }}
            >
              <p
                className="fs-2"
                style={{ color: "#000", fontWeight: "600", marginBottom: "10px" }}
              >
                Price: ₹{data.price}
              </p>
              <p className="fs-4" style={{ color: "#000" }}>
                Description: {data.description}
              </p>
            </div>

            {/* Buttons */}
            {uid === null ? (
              <Link
                to="/login"
                className="btn btn-lg mt-4 text-white"
                style={{
                  backgroundColor: "#EA9BCB",
                  borderRadius: "50px",
                  padding: "12px 30px",
                  transition: "all 0.5s ease",
                  boxShadow: "0 0 20px rgba(234,155,203,0.5)",
                  fontWeight: "600",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#3B2A3E";
                  e.target.style.transform = "scale(1.08)";
                  e.target.style.boxShadow = "0 0 25px 10px rgba(234,155,203,0.7)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#EA9BCB";
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 0 20px rgba(234,155,203,0.5)";
                }}
              >
                <span style={shimmerStyle}>Login to Add to Cart</span>
              </Link>
            ) : inCart ? (
              <p className="mt-4 fs-3 text-success">
                This product is already in your cart.
              </p>
            ) : (
              <button
                className="btn btn-lg mt-4 text-white"
                style={{
                  backgroundColor: "#EA9BCB",
                  borderRadius: "50px",
                  padding: "12px 30px",
                  transition: "all 0.5s ease",
                  boxShadow: "0 0 20px rgba(234,155,203,0.5)",
                  fontWeight: "600",
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#3B2A3E";
                  e.target.style.transform = "scale(1.08)";
                  e.target.style.boxShadow = "0 0 25px 10px rgba(234,155,203,0.7)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#EA9BCB";
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "0 0 20px rgba(234,155,203,0.5)";
                }}
                onClick={handleSubmit}
              >
                <span style={shimmerStyle}>Add to Cart</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Extra CSS for animation */}
      <style>
        {`
          /* Shimmer animation */
          @keyframes shine {
            0% { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }

          /* Image hover effect */
          .img-container {
            display: inline-block;
            overflow: hidden;
            border-radius: 20px;
            transition: all 0.4s ease-in-out;
          }

          .perfume-image {
            height: 600px;
            width: 600px;
            border-radius: 20px;
            transition: all 0.5s ease;
          }

          .perfume-image:hover {
            transform: scale(1.08);
            box-shadow: 0 0 30px 10px rgba(234,155,203,0.5);
            cursor: pointer;
          }
        `}
      </style>

      <Footer />
    </>
  );
};

export default ProdDetails;




