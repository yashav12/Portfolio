import React from 'react';
import './Qualifications.css';
import { GraduationCap, School } from 'lucide-react';

const Qualifications = () => {
  return (
    <section id="qualifications" className="section">
      <div className="container">
        <h2>Qualifications</h2>
        <div className="timeline">
          <div className="timeline-item glass-panel">
            <div className="timeline-icon">
              <GraduationCap />
            </div>
            <div className="timeline-content">
              <h3>B.Tech CSE Pursuing</h3>
              <h4>Sant Baba Bhag Singh University</h4>
              <p>Currently pursuing Bachelor of Technology in Computer Science Engineering, focusing on software development and modern technologies.</p>
            </div>
          </div>
          
          <div className="timeline-item glass-panel">
            <div className="timeline-icon">
              <School />
            </div>
            <div className="timeline-content">
              <h3>High School (Non-Medical)</h3>
              <h4>Triple-M School</h4>
              <p>Completed higher secondary education with a focus on Mathematics, Physics, and Chemistry, laying a strong analytical foundation.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Qualifications;
