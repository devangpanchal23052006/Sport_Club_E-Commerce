import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lora&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .about-hero {
          min-height: 360px;
          background: linear-gradient(120deg, #b2c8df 0%, #faf9ee 80%, #cce7f7 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          border-radius: 0 0 40px 40px;
          box-shadow: 0 8px 32px rgba(110,133,183,0.10);
          margin-bottom: 40px;
          padding: 20px;
          position: relative;
          overflow: hidden;
        }

        .about-title {
          font-size: 3rem;
          color: #6E85B7;
          font-family: 'Playfair Display', serif;
          margin-bottom: 16px;
          letter-spacing: 2px;
          font-weight: 700;
          text-shadow: 0 2px 8px rgba(110,133,183,0.08);
          animation: slideInDown 1.1s cubic-bezier(.77,0,.18,1) both;
        }

        .about-desc {
          color: #476d85;
          font-size: 1.25rem;
          max-width: 700px;
          margin: 0 auto 40px;
          font-family: 'Lora', serif;
          line-height: 1.6;
          opacity: 0;
          animation: fadeInUp 1.3s 0.3s cubic-bezier(.77,0,.18,1) forwards;
        }

        .back-home-btn {
          background: #6E85B7;
          color: #fff;
          border: none;
          padding: 12px 32px;
          border-radius: 50px;
          font-size: 1rem;
          font-family: 'Lora', serif;
          font-weight: 600;
          letter-spacing: 1px;
          cursor: pointer;
          opacity: 0;
          transform: scale(0.7) translateY(40px);
          animation: btnReveal 0.8s 1.8s cubic-bezier(.34,1.56,.64,1) forwards;
          box-shadow: 0 6px 18px rgba(110,133,183,0.25);
          transition: all 0.3s ease;
        }

        .back-home-btn:hover {
          background: #476d85;
          transform: scale(1.1) translateY(-3px);
          box-shadow: 0 8px 24px rgba(110,133,183,0.35);
        }

        @keyframes slideInDown {
          0% {opacity:0; transform: translateY(-60px);}
          100% {opacity:1; transform: translateY(0);}
        }

        @keyframes fadeInUp {
          0% {opacity:0; transform: translateY(60px);}
          100% {opacity:1; transform: translateY(0);}
        }

        @keyframes btnReveal {
          0% {opacity:0; transform: scale(0.7) translateY(40px);}
          100% {opacity:1; transform: scale(1) translateY(0);}
        }

      `}</style>

      <div className="about-hero">
        <h1 className="about-title">About Us</h1>

        <p className="about-desc">
          Sport Club is a dedicated platform designed to bring together people who share a passion for sports.  
          Our mission is to inspire youth, encourage fitness, and give talented athletes a path to shine on national
          and international stages.  
          We believe sporting spirit builds community, character, and champions.
        </p>

        <button
          onClick={() => navigate("/")}
          className="back-home-btn"
        >
          Back to Home
        </button>
      </div>
    </>
  );
};

export default About;
