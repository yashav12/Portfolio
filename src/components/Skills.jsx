import React from 'react';
import './Skills.css';

const skillsData = [
  { name: 'HTML & CSS', level: 90 },
  { name: 'JAVASCRIPT', level: 85 },
  { name: 'PYTHON , DJANGO', level: 75 },
  { name: 'REACT , NODE.JS', level: 50 },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-container glass-panel">
          {skillsData.map((skill, index) => (
            <div className="skill-item" key={index}>
              <div className="skill-info">
                <h3>{skill.name}</h3>
                <span>{skill.level}%</span>
              </div>
              <div className="skill-bar">
                <div 
                  className="skill-progress" 
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
