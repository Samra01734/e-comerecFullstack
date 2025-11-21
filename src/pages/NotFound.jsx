import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1>404</h1>
        <h2>Oops! Page Not Found</h2>
        <p>
          The page you’re looking for doesn’t exist or has been moved.
          Let’s get you back on track.
        </p>

        <div className="notfound-buttons">
          <Link to="/" className="btn-home">Return Home</Link>
          <Link to="/contact" className="btn-report">Report Problem</Link>
        </div>
      </div>

      <div className="notfound-image">
        <img
          src="https://tse4.mm.bing.net/th/id/OIP.bVFt5mFczg6kIl5hieCnJQHaHa?pid=Api&P=0&h=220"
          alt="404 Illustration"
        />
      </div>
    </div>
  );
};

export default NotFound;
