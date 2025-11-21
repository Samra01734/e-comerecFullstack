import React from "react";
import "./About.css";
import { useAuth } from "../store/auth";

const About = () => {
  const { user } = useAuth();  // ✅ Get logged-in user

  return (
    <div className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About RandomText</h1>

        {/* ✅ Show username if logged-in */}
        {user && (
          <h3 style={{ marginTop: "10px", color: "#0d9488" }}>
            Welcome, {user.username} 👋
          </h3>
        )}

        <p>
          Empowering smarter shopping experiences with trust, innovation, and a touch of elegance.
        </p>

        <img
          src="https://tse1.mm.bing.net/th/id/OIP.VU6OJERkW29SfnwNfrOIGAHaFo?pid=Api&P=0&h=220"
          alt="About RandomText"
          className="about-hero-img"
        />
      </section>

      {/* Info Section */}
      <section className="about-info">
        <div className="about-row">
          <div className="about-box">
            <h3>Our Story</h3>
            <p>
              RandomText began with a vision — to redefine modern ecommerce with transparency,
              simplicity, and style. Our journey started small, but our goals were always big.
            </p>
          </div>

          <div className="about-box">
            <h3>Our Mission</h3>
            <p>
              To deliver premium products and seamless service that connect people to what matters most.
            </p>
          </div>
        </div>

        <div className="about-row">
          <div className="about-box">
            <h3>Our Vision</h3>
            <p>
              We aim to build a future where online shopping feels personal, effortless, and inspiring.
            </p>
          </div>

          <div className="about-box">
            <h3>Our Values</h3>
            <p>
              Integrity, innovation, and customer-first thinking guide everything we create and deliver.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 RandomText. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default About;
