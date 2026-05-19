import React from 'react';
import './Contact.css';
import { Mail, Code2, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2>Get In Touch</h2>
        <p className="contact-subtitle">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>
        
        <div className="contact-container">
          <div className="contact-info glass-panel">
            <div className="info-item">
              <div className="icon-wrapper">
                <Mail />
              </div>
              <div>
                <h4>Email</h4>
                <a href="mailto:dk9815362@gmail.com">dk9815362@gmail.com</a>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon-wrapper">
                <Phone />
              </div>
              <div>
                <h4>Phone</h4>
                <p>9815362994</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon-wrapper">
                <MapPin />
              </div>
              <div>
                <h4>Location</h4>
                <p>Punjab, India</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="icon-wrapper">
                <Code2 />
              </div>
              <div>
                <h4>GitHub</h4>
                <a href="https://github.com/yashav12" target="_blank" rel="noopener noreferrer">github.com/yashav12</a>
              </div>
            </div>
          </div>
          
          <div className="contact-form glass-panel">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="5" placeholder="Your Message"></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
            </form>
          </div>
        </div>
      </div>
      
      <footer className="footer">
        <p>Built by Daljit Kaur. &copy; {new Date().getFullYear()}</p>
      </footer>
    </section>
  );
};

export default Contact;
