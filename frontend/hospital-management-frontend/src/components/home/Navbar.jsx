// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar-root">
      <div className="navbar-toolbar">
        <div className="navbar-logo">
          <img
            src={process.env.PUBLIC_URL + '/WebsiteLogo.png'}
            alt="LifeBridge Hospital Logo"
            className="navbar-logo-img"
          />
          <span className="navbar-title">LifeBridge Hospital</span>
        </div>
        <div className="navbar-links">
          <Link to="/login" className="navbar-link-btn">Login</Link>
          <Link to="/register" className="navbar-link-btn">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

