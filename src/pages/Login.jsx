import React, { useState } from "react";
import "./Login.css";
import { toast } from "react-toastify";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      console.log("Login Response:", data);

      if (res.ok) {
        toast("Login Successful!");

        // Token save in localStorage for authenticated routes
        localStorage.setItem("token", data.token);
              

        // Optional: redirect to dashboard
        // window.location.href = "/dashboard";
      } else {
        toast.error(" Login Failed: " + data.message);
      }
    } catch (error) {
      alert("Server Error: " + error.message);
    }
  };

  return (
    <>
      <section className="register-container">
        <div className="register-img">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP._pFL2JstsDCcFh0mJqTx-gHaFN?pid=Api&P=0&h=220"
            alt="login"
          />
        </div>

        <div className="register-form">
          <h2>Login</h2>
          <p>Welcome back! Please enter your details</p>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={loginData.email}
              onChange={handleInput}
              required
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={loginData.password}
              onChange={handleInput}
              required
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </section>

      <footer className="form-footer">
        © 2025 YourApp. All rights reserved.
      </footer>
    </>
  );
};

export default Login;
