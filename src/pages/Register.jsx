import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (res.ok) {
        alert(" Registration Successful!");

        // save token
        localStorage.setItem("token", data.token);

        // redirect to login page
        navigate("/login");

        // clear form
        setUser({
          username: "",
          email: "",
          phone: "",
          password: "",
        });
      } else {
        alert(" Registration Failed: " + data.message);
      }
    } catch (error) {
      alert(" Server Error: " + error.message);
    }
  };

  return (
    <>
      <section className="register-container">
        <div className="register-img">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.VU6OJERkW29SfnwNfrOIGAHaFo?pid=Api&P=0&h=220"
            alt="registration"
          />
        </div>

        <div className="register-form">
          <h2>Create an Account</h2>
          <p>Join us today — it’s quick and easy!</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Username"
              name="username"
              value={user.username}
              onChange={handleInput}
              required
            />
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={user.email}
              onChange={handleInput}
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              name="phone"
              value={user.phone}
              onChange={handleInput}
              required
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={user.password}
              onChange={handleInput}
              required
            />
            <button type="submit">Register</button>
          </form>
        </div>
      </section>

      <footer className="form-footer">
        © 2025 GreenCart. All rights reserved.
      </footer>
    </>
  );
};

export default Register;
