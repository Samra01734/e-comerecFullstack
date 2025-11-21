import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();

  // ✅ Check authentication
  const isLoggedIn = !!localStorage.getItem("token");

  // ✅ Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");

    alert("Logged out successfully!");

    navigate("/login");
  };

  return (
    <header>
      <div className="navbar-container">
        {/* ✅ Brand Logo */}
        <div className="logo-brand">
          <NavLink to="/" className="logo-text">
            Random<span className="highlight">Text</span>
          </NavLink>
        </div>

        {/* ✅ Menu */}
        <nav>
          <ul>
            <li>
              <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
                About
              </NavLink>
            </li>

            <li>
              <NavLink to="/service" className={({ isActive }) => (isActive ? "active" : "")}>
                Service
              </NavLink>
            </li>

            <li>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
                Contact
              </NavLink>
            </li>

            {/* ✅ Show Register & Login ONLY when NOT logged in */}
            {!isLoggedIn && (
              <>
                <li>
                  <NavLink to="/register" className={({ isActive }) => (isActive ? "active" : "")}>
                    Register
                  </NavLink>
                </li>

                <li>
                  <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
                    Login
                  </NavLink>
                </li>
              </>
            )}

            {/* ✅ Show Logout ONLY when logged in */}
            {isLoggedIn && (
              <li>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
