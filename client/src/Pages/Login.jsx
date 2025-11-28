import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2"; // ✅ import sweetalert2

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log("Login success:", data);

      // ✅ Save user info in localStorage
      localStorage.setItem("userId", data.id);
      localStorage.setItem("userEmail", data.email || email);
      localStorage.setItem("welcomeShown", "false"); // reset welcome flag

      // ✅ Stylish popup
      Swal.fire({
        title: `Welcome back 👋`,
        text: `You are logged in as ${data.email || email}`,
        icon: "success",
        background: "#FFE6F6",
        color: "#3B2A3E",
        confirmButtonColor: "#EA9BCB",
        confirmButtonText: "Continue Shopping 💐",
      }).then(() => {
        navigate("/Product");
      });
    } else {
      Swal.fire({
        title: "Invalid Email or Password ❌",
        text: "Please check your credentials and try again.",
        icon: "error",
        confirmButtonColor: "#3B2A3E",
      });
    }
  };

  // useEffect(() => {
  //   const id = localStorage.getItem("id");
  //   if (id) {
  //     navigate("/Product");
  //   }
  // }, [navigate]);

  return (
    <>
      <div className="container">
        <h1 className="text-center my-5">Log In to Your Account</h1>
        <form
          className="w-50 mx-auto border border-warning p-4"
          onSubmit={handleSubmit}
        >
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              type="email"
              name="email"
              className="form-control"
              id="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              id="password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-warning w-100">
            Sign In
          </button>

          <p className="text-center my-3">
            Don't have an account? <Link to="/signup">Sign up here</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default Login;

