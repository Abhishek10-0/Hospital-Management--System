import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";
import isTokenExpired from "../utils/isTokenExpired";
import "./LoginPage.css";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!email || !password) {
      setMessage("Please enter both email and password.");
      return;
    }
    const credentials = { email, password };
    try {
      const response = await loginUser(credentials);
      if (isTokenExpired(response.token)) {
        setMessage("Session Expired. Please login again.");
        return;
      }
      if (!response || !response.token) {
        setMessage("Invalid response from server. Please try again.");
        return;
      }
      sessionStorage.setItem("token", response.token);
      const roleRoutes = {
        ROLE_PATIENT: "/patient/profile",
        ROLE_ADMIN: "/admin/profile",
        ROLE_DOCTOR: "/doctor/profile",
        ROLE_NURSE: "/nurse/profile",
        ROLE_STAFF: "/staff/profile",
      };
      const route = roleRoutes[response.role];
      if (route) {
        navigate(route);
      } else {
        setMessage("Unknown role. Please contact support.");
      }
    } catch (error) {
      setMessage(
        "Login failed. Please check your credentials or try again later."
      );
    }
  };

  return (
    <div className="login-root">
      <div className="login-card">
        <img
          src={process.env.PUBLIC_URL + "/WebsiteLogo.png"}
          alt="Website Logo"
          className="login-logo"
        />
        <div className="login-title">Welcome to LifeBridge Hospital</div>
        <form className="login-form" onSubmit={handleLogin}>
          <input
            className="login-input"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <input
            className="login-input"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            required
          />
          <div style={{ textAlign: "right", marginBottom: 8 }}>
            <label style={{ fontSize: "0.98rem", color: "#555" }}>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword((prev) => !prev)}
                style={{ marginRight: 6 }}
              />
              Show Password
            </label>
          </div>
          {message && <div className="login-error">{message}</div>}
          <button className="login-btn" type="submit">
            Login
          </button>
        </form>
        <div className="login-links">
          <Link to="/" className="login-link">
            Home
          </Link>
          <Link to="/register" className="login-link">
            Register
          </Link>
          <Link to="/forgot-password" className="login-link">
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
