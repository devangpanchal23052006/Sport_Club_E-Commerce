import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("id", data.id);
        navigate("/products");
      } else {
        setError("Invalid email or password. Please try again.");
      }
    } catch (err) {
      setError("Something went wrong. Try again later.");
    }
  };

  useEffect(() => {
    const id = localStorage.getItem("id");
    if (id) navigate("/");
  }, [navigate]);

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100"
      style={{
        backgroundImage: "url('/admin-bg.jpg')", 
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="p-5 rounded-4 shadow-lg"
        style={{
          width: "400px",
          background: "rgba(15, 6, 6, 0.3)",
          backdropFilter: "blur(0)",
          border: "1px solid rgba(31, 16, 16, 0.32)",
        }}
      >
        <h2 className="text-center text-warning fw-bold mb-4">Admin Login</h2>
        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold text-light">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              name="email"
              className="form-control bg-transparent text-light border-light"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label
              htmlFor="password"
              className="form-label fw-semibold text-light"
            >
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              name="password"
              className="form-control bg-transparent text-light border-light"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100 fw-bold">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
