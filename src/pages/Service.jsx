import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <div className="services-container">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="hero-text">
          <h1>Our Services</h1>
          <p>
            At RandomText, we take pride in offering quality, trust, and innovation.
            Explore our range of professional services designed to make your shopping
            experience smooth and satisfying.
          </p>
        </div>
        <div className="hero-img">
          <img
            src="https://tse2.mm.bing.net/th/id/OIP.msfb5Wm3RTKAQ01R6EZgRgHaHa?pid=Api&P=0&h=220"
            alt="Services Overview"
          />
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>What We Offer</h2>
        <div className="services-grid">
          <div className="service-card">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.MmbOadjdQN6bAgqOjEcGZgHaHa?pid=Api&P=0&h=220"
              alt="Quality"
            />
            <h3>High-Quality Products</h3>
            <p>
              Every product is carefully selected and tested to ensure top performance
              and durability.
            </p>
          </div>

          <div className="service-card">
            <img
              src="https://tse1.mm.bing.net/th/id/OIP.ZPvwSriCQF3Y65TAAvoavQHaFj?pid=Api&P=0&h=220"
              alt="Fast Delivery"
            />
            <h3>Fast & Reliable Delivery</h3>
            <p>
              We deliver across multiple regions with quick, safe, and trackable shipping.
            </p>
          </div>

          <div className="service-card">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.uWJwg1lq0ypjfc10qIMv4gHaHa?pid=Api&P=0&h=220"
              alt="Secure Payment"
            />
            <h3>Secure Payment</h3>
            <p>
              Your payments are encrypted and processed through trusted gateways for peace of mind.
            </p>
          </div>

          <div className="service-card">
            <img
              src="https://tse2.mm.bing.net/th/id/OIP.I_zdRbpqNY5tiEkmNjo9swHaFi?pid=Api&P=0&h=220"
              alt="Customer Support"
            />
            <h3>24/7 Customer Support</h3>
            <p>
              Our support team is always here to assist you with your queries and orders.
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

export default Services;
