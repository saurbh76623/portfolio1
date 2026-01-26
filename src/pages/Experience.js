import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import '../styles/Experience.css';

function Experience() {
  return (
    <div className="experience">
      <h1>Experience</h1>
      
      <div className="experience-timeline">
        {portfolioConfig.experience.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-marker"></div>
            
            <div className="experience-card">
              <div className="experience-header">
                <div>
                  <h3>{exp.position}</h3>
                  <p className="company-name">{exp.company}</p>
                </div>
                <span className="experience-period">{exp.period}</span>
              </div>

              <p className="location">📍 {exp.location}</p>

              <div className="responsibilities">
                <h4>Key Achievements:</h4>
                <ul>
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Experience;
