import React, { useState } from "react";
import Navbar from "../Component/Navbar";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Print user input in console
    console.log("----- New Contact Message -----");
    console.log("Name:", form.name);
    console.log("Email:", form.email);
    console.log("Message:", form.message);
    console.log("-----------------------------");

    // ✅ Alert popup for user
    alert("Thanks for contacting us ❤️");

    // ✅ Reset form after submit
    setForm({ name: "", email: "", message: "" });
  };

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
          0% { transform: scale(1) translateY(0px) translateX(0px); }
          100% { transform: scale(1.08) translateY(-20px) translateX(20px); }
        }
        .contact-title, .contact-subtitle {
          position: relative;
          z-index: 1;
        }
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
          0%,100% { border-color: transparent }
          50% { border-color: #6E85B7; }
        }
        .contact-subtitle {
          color: #2a506d;
          font-size: 1.2rem;
          animation: fadeInUp 1.2s;
        }
        .contact-glass-card {
          max-width: 400px;
          margin: -60px auto 40px auto;
          background: rgba(255,255,255,0.85);
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(110,133,183,0.18);
          padding: 32px 24px;
          text-align: center;
          animation: fadeInUp 1.5s;
          position: relative;
          z-index: 2;
        }
        @keyframes fadeInUp {
          0% {opacity:0; transform:translateY(40px);}
          100% {opacity:1; transform:translateY(0);}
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
        .contact-glass-card input:focus,
        .contact-glass-card textarea:focus {
          outline: none;
          border-color: #6E85B7;
          box-shadow: 0 2px 8px #B2C8DF44;
        }
        .contact-glass-card button {
          background: #6E85B7;
          color: #fff;
          border: none;
          padding: 12px 32px;
          border-radius: 25px;
          font-weight: bold;
          margin-top: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .contact-glass-card button:hover {
          background: #476d85;
          transform: scale(1.06) translateY(-2px);
          box-shadow: 0 6px 18px rgba(110,133,183,0.3);
        }
      `}</style>

      <Navbar />

      <div className="contact-hero">
        <h1 className="contact-title typewriter">Contact Sport Club</h1>
        <p className="contact-subtitle">Let your queries reach us smoothly!</p>
      </div>

      <div className="contact-glass-card">
        <h2>Send us a Message</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            value={form.name}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            value={form.email}
            onChange={handleChange}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </>
  );
};

export default Contact;
