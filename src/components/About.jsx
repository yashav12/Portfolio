import React from 'react';
import './About.css';
import { User, Code, Target, BookOpen } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text glass-panel">
            <p>
              To secure a challenging position in a reputable organization where I can apply my skills, gain hands-on experience, and continuously learn to contribute meaningfully to the company's success.
            </p>
            <p>
              I am a passionate and dedicated final-year Computer Science Engineering student with a strong interest in Html,Css and Javascript. I am eager to learn new technologies, improve my skills, contribute to the growth of the organization while developing my career in the field of web development.
            </p>
          </div>
          
          <div className="about-cards">
            <div className="about-card glass-panel">
              <User className="card-icon" />
              <h3>Dedicated</h3>
              <p>Passionate final-year CSE student.</p>
            </div>
            <div className="about-card glass-panel">
              <Code className="card-icon" />
              <h3>Web Dev</h3>
              <p>Focused on creating modern UI/UX.</p>
            </div>
            <div className="about-card glass-panel">
              <BookOpen className="card-icon" />
              <h3>Fast Learner</h3>
              <p>Eager to learn new technologies.</p>
            </div>
            <div className="about-card glass-panel">
              <Target className="card-icon" />
              <h3>Goal Oriented</h3>
              <p>Driven to contribute to company success.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
