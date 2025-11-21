import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to NovaMart</h1>
          <p>
            Discover a new world of quality products and seamless shopping.
            Your trusted destination for modern, reliable, and fast ecommerce
            experiences.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn-primary">Shop Now</Link>
            <Link to="/about" className="btn-secondary">Learn More</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat">
          <h2>1000+</h2>
          <p>Products Available</p>
        </div>
        <div className="stat">
          <h2>500+</h2>
          <p>Happy Customers</p>
        </div>
        <div className="stat">
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose Us?</h2>
        <div className="features">
          <div className="feature-card">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.MmbOadjdQN6bAgqOjEcGZgHaHa?pid=Api&P=0&h=220"
              alt="Quality Products"
            />
            <h3>Premium Quality</h3>
            <p>We offer only the best products that meet international standards.</p>
          </div>

          <div className="feature-card">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.ZPvwSriCQF3Y65TAAvoavQHaFj?pid=Api&P=0&h=220"
              alt="Fast Delivery"
            />
            <h3>Fast Delivery</h3>
            <p>Get your favorite products delivered quickly and safely.</p>
          </div>

          <div className="feature-card">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.uWJwg1lq0ypjfc10qIMv4gHaHa?pid=Api&P=0&h=220"
              alt="Secure Payments"
            />
            <h3>Secure Payments</h3>
            <p>Your transactions are encrypted and fully protected.</p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 NovaMart. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
