import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import '../styles/Education.css';

function Education() {
  return (
    <div className="education">
      <h1>Education</h1>
      
      <div className="education-container">
        {portfolioConfig.education.map((edu, index) => (
          <div key={index} className="education-card">
            <div className="education-header">
              <h3>{edu.degree}</h3>
              <span className="education-period">{edu.period}</span>
            </div>
            
            <div className="education-details">
              <p className="school-name">{edu.school}</p>
              <p className="field">{edu.field}</p>
              {edu.cgpa && <p className="cgpa">CGPA: <strong>{edu.cgpa}</strong></p>}
            </div>

            <div className="education-icon">🎓</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Education;
