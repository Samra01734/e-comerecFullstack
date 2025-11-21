import React, { useEffect } from "react";
import "./Register.css";   

const Logout = () => {

  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
  }, []);

  return (
    <>
      <section className="register-container">

        <div className="register-img">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.eWqY1hPQidmsZjo0XP8tpwHaHa?pid=Api&P=0&h=220"
            alt="logout"
          />
        </div>

        <div className="logout-box">
          <h2>Logged Out</h2>
          <p>You have been successfully logged out.</p>

          <button onClick={() => window.location.href = "/login"}>
            Go to Login
          </button>
        </div>

      </section>

      <footer className="form-footer">
        © 2025 YourApp. All rights reserved.
      </footer>
    </>
  );
};

export default Logout;
