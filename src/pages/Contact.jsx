import React, { useEffect, useState } from "react";
import "./Contact.css";
import { useAuth } from "../store/auth";

const Contact = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
  });

  // ✅ Auto-fill username & email when user loads
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        email: user.email || "",
        message: "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:5000/api/form/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    alert(data.message);

    setFormData({
      username: user?.username || "",
      email: user?.email || "",
      message: "",
    });

  } catch (error) {
    toast(" Failed to send message");
  }
};


  return (
    <section className="contact-section">
      <div className="contact-container">

        <div className="contact-img">
          <img
            src="https://tse1.mm.bing.net/th/id/OIP.jEzPKIUcRD2LQGrNF-WxHgHaHa?pid=Api&P=0&h=220"
            alt="contact"
          />
        </div>

        <div className="contact-form">
          <h2>Contact Us</h2>
          <p>We’d love to hear from you!</p>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Your Name"
              value={formData.username}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

      <div className="map-section">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps?q=karachi&output=embed"
        ></iframe>
      </div>
    </section>
  );
};

export default Contact;
