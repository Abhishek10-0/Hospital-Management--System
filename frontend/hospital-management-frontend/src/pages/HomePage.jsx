import React from "react";
import "./HomePage.css";

const stats = [
  { label: "Years Experience", value: "20+" },
  { label: "Success Rate", value: "95%" },
  { label: "Patients Treated", value: "5,000+" },
  { label: "Departments", value: "10+" },
];

const departments = [
  { name: "Emergency Department", icon: "🚑" },
  { name: "Pediatric Department", icon: "👶" },
  { name: "Obstetrics and Gynecology", icon: "👩‍⚕️" },
  { name: "Cardiology Department", icon: "❤️" },
  { name: "Neurology Department", icon: "🧠" },
  { name: "Psychiatry Department", icon: "🧑‍⚕️" },
];

const HomePage = () => {
  return (
    <div className="homepage-root">
      {/* Hero Section */}
      <section className="hero-section-pro">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1 className="hero-headline">Compassionate care,<br />exceptional results.</h1>
            <p className="hero-sub">Your health, our priority. Trusted by thousands of families.</p>
            <div className="hero-btn-group">
              <a href="/login" className="hero-btn primary">Login</a>
              <a href="/register" className="hero-btn secondary">Register</a>
            </div>
            <div className="hero-stats-bar">
              {stats.map((stat, i) => (
                <div className="hero-stat" key={i}>
                  <div className="hero-stat-value">{stat.value}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="about-section">
        <div className="about-content">
          <div className="about-text">
            <h2>ABOUT US</h2>
            <h3>ProHealth is a team of experienced medical professionals</h3>
            <p>
              We are dedicated to providing the best healthcare services with compassion and expertise. Our team of doctors, nurses, and staff work together to ensure every patient receives personalized care and attention.
            </p>
          </div>
          <div className="about-img">
            <img src="/about-team.jpg" alt="Medical Team" />
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="departments-section">
        <h2 className="section-title">Our Departments<br /><span>For Your Health</span></h2>
        <div className="departments-grid">
          {departments.map((dept, i) => (
            <div className={`department-card${i === 1 ? " active" : ""}`} key={dept.name}>
              <div className="department-icon">{dept.icon}</div>
              <div className="department-name">{dept.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="homepage-footer">
        &copy; 2026 LifeBridge Hospital. All rights reserved.
      </footer>
    </div>
  );
};

export default HomePage;
