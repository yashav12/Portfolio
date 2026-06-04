import React from 'react';
import profileImg from "../assets/image (2).jpeg";
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero section">
      <div className="container hero-container">
        <div className="hero-content glass-panel">
          <div className="hero-text">
            <h3 className="greeting">Hello, I'm</h3>
            <h1 className="name">DALJIT KAUR</h1>
            <h2 className="title">FRONTEND DEVELOPER</h2>
            <p className="bio">
              Passionate about building beautiful, interactive, and responsive web applications.
            </p>
            <div className="cta-buttons">
              <a href="#projects" className="btn btn-primary">View Work</a>
              <a href="#contact" className="btn btn-secondary">Contact Me</a>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="glow-effect"></div>
            <img src={profileImg} alt="Daljit Kaur" className="hero-image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
