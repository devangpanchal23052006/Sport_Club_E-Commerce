import React from "react";
import Navbar from "../Component/Navbar";
import Footer from "../Component/Footer";
import contactbg from "../assets/bg1.jpg"; // background image

const Home = () => (
  <>
    <Navbar />
    <div
      className="hero-section"
      style={{
        background: "linear-gradient(135deg, #FFE6F6, #D6C3E2, #F7F3F1)",
        position: "relative",
        paddingBottom: "40px",
      }}
    >
      {/* Background Image */}
      <img
        src={contactbg}
        alt="Venera Fragrance Perfume"
        className="bg-image w-100"
        style={{
          height: "70vh",
          objectFit: "cover",
          borderRadius: "0 0 40px 40px",
          boxShadow: "0 8px 32px rgba(59, 42, 62, 0.25)",
          filter: "brightness(0.93) saturate(1.05)",
        }}
      />

      {/* Content Box */}
      <div
        style={{
          position: "absolute",
          top: "28%",
          left: "10%",
          background: "rgba(255, 255, 255, 0.85)",
          padding: "32px 40px",
          borderRadius: "28px",
          maxWidth: "440px",
          boxShadow: "0 6px 28px rgba(59, 42, 62, 0.25)",
          border: "1px solid rgba(59, 42, 62, 0.2)",
        }}
      >
        <h1
          style={{
            fontFamily: "Playfair Display, serif",
            fontWeight: 700,
            fontSize: "2.5rem",
            color: "#3B2A3E", // dark elegant color
            marginBottom: "12px",
          }}
        >
          Discover Your Experience
        </h1>
        <p
          style={{
            color: "#000", // black description text
            fontSize: "1.1rem",
            lineHeight: "1.6",
          }}
        >
          Premium sports gear for peak performance and unstoppable passion.Your journey to becoming a champion starts here — the best equipment in one place.
         </p>
        <button
          
          style={{
            marginTop: "18px",
            background: "#EA9BCB",
            border: "none",
            padding: "12px 28px",
            fontSize: "1rem",
            fontWeight: "600",
            color: "#fff",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.background = "#3B2A3E")}
          onMouseOut={(e) => (e.target.style.background = "#EA9BCB")}
          
        >
          Explore Collection
        </button>
      </div>
    </div>

    <Footer />
  </>
);

export default Home;



