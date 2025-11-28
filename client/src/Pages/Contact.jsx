import React from "react";
import Navbar from "../Component/Navbar";
const Contact = () => {
  return (
    <>
      <style>{`
        .contact-hero {
          position: relative;
          min-height: 400px;
          height: 50vh;
          background: linear-gradient(120deg, #f8e1f4cc, #e0f7facc, #fceabbcc);
          text-align: center;
          padding: 80px 20px 60px 20px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .contact-hero::before {
          content: "";
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: url('/water2.jpg') center/cover no-repeat;
          z-index: 0;
          opacity: 0.7;
          animation: kenburns 18s ease-in-out infinite alternate;
        }
        @keyframes kenburns {
          0% {
            transform: scale(1) translateY(0px) translateX(0px);
          }
          100% {
            transform: scale(1.08) translateY(-20px) translateX(20px);
          }
        }
        .contact-title,
        .contact-subtitle {
          position: relative;
          z-index: 1;
        }
        /* Typewriter effect for heading */
        .typewriter {
          overflow: hidden;
          border-right: .15em solid #6E85B7;
          white-space: nowrap;
          margin: 0 auto;
          letter-spacing: .15em;
          animation: typing 2.5s steps(30, end), blink-caret .75s step-end infinite;
        }
        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }
        @keyframes blink-caret {
          from, to { border-color: transparent }
          50% { border-color: #6E85B7; }
        }
        .contact-title {
          font-size: 2.5rem;
          color: #6E85B7;
          margin-bottom: 10px;
          font-family: serif;
          animation: fadeInDown 1s;
        }
        .contact-subtitle {
          color: #B2C8DF;
          font-size: 1.2rem;
          animation: fadeInUp 1.2s;
        }
        .contact-glass-card {
          max-width: 400px;
          margin: -60px auto 40px auto;
          background: rgba(255,255,255,0.85); /* More solid, no blur */
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(110,133,183,0.18);
          padding: 32px 24px;
          text-align: center;
          animation: fadeInUp 1.5s;
          position: relative;
          z-index: 2;
        }
        .contact-glass-card input,
        .contact-glass-card textarea {
          width: 100%;
          margin: 10px 0;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid #B2C8DF;
          background: rgba(255,255,255,0.7);
          font-size: 1rem;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        /* Smooth focus effect on input */
        .contact-glass-card input:focus,
        .contact-glass-card textarea:focus {
          outline: none;
          border-color: #6E85B7;
          box-shadow: 0 2px 8px #B2C8DF33;
        }
        .contact-glass-card button {
          background: #B2C8DF;
          color: #fff;
          border: none;
          padding: 12px 32px;
          border-radius: 25px;
          font-weight: bold;
          margin-top: 10px;
          transition: background 0.3s;
        }
        .contact-glass-card button:hover {
          background: #6E85B7;
        }
      `}</style>
      <Navbar />
      <div className="contact-hero">
        <h1 className="contact-title typewriter">Contact Sport Club</h1>
        <p className="contact-subtitle">Let your queries float to us like a beautiful scent!</p>
      </div>
      <div className="contact-glass-card">
        <h2>Send us a Message</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="4" required />
          <button type="submit">Send</button>
        </form>
      </div>
    </>
  );
};
export default Contact;
