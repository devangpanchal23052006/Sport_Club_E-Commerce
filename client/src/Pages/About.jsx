import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/"); // Redirects to home page after 2 seconds
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Lora&display=swap" rel="stylesheet" />
      <style>{`
        .about-hero {
          min-height: 340px;
          background: linear-gradient(120deg, hsla(211, 57%, 72%, 1.00) 0%, #FAF9EE 80%, #B2C8DF 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          border-radius: 0 0 40px 40px;
          box-shadow: 0 8px 32px rgba(110,133,183,0.10);
          margin-bottom: 40px;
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
          z-index: 1;
          position: relative;
          animation: slideInDown 1.1s cubic-bezier(.77,0,.18,1) both;
        }
        .about-desc {
          color: #6E85B7;
          font-size: 1.3rem;
          max-width: 650px;
          margin: 0 auto;
          z-index: 1;
          position: relative;
          font-family: 'Lora', serif;
          animation: fadeInUp 1.3s 0.3s cubic-bezier(.77,0,.18,1) both;
        }
        @keyframes slideInDown {
          0% { opacity: 0; transform: translateY(-60px) scale(0.95);}
          80% { transform: translateY(10px) scale(1.02);}
          100% { opacity: 1; transform: translateY(0) scale(1);}
        }
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(60px);}
          100% { opacity: 1; transform: translateY(0);}
        }
        .about-hero::after {
          content: "";
          position: absolute;
          left: 10px; right: 10px; bottom: 10px; height: 8px;
          border-radius: 0 0 30px 30px;
          background: linear-gradient(90deg, #B2C8DF 0%, #FAF9EE 100%);
          opacity: 0.18;
          filter: blur(8px);
          z-index: 1;
          animation: borderGlow 2.5s infinite alternate;
        }
        @keyframes borderGlow {
          0% { opacity: 0.12; }
          100% { opacity: 0.25; }
        }
      `}</style>
      <div className="about-hero">
        <h1 className="about-title">About Us</h1>
        <p className="about-desc">
          Sport Club is a dedicated platform designed to bring together people who share a passion for sports. 
          Our goal is to inspire youth, promote a healthy lifestyle, and 
          provide opportunities for talented athletes to grow and shine at national and international levels.<br /><br />
          
        </p>
      </div>
    </>
  );
};

export default About;