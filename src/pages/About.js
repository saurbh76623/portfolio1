import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import '../styles/About.css';

function About() {
  return (
    <div className="about">
      <h1>About Me</h1>
      
      <div className="about-content">
        <section className="about-section">
          <h2>My Journey</h2>
          <p>
            {portfolioConfig.bio}
          </p>
        </section>

        <section className="about-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Data Analysis & Visualization</h3>
              <ul>
                {(portfolioConfig.skills['Data Analysis and Visualization'] || []).slice(0, 4).map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="skill-card">
              <h3>Programming Languages</h3>
              <ul>
                {(portfolioConfig.skills['Programming Languages'] || []).slice(0, 4).map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
            <div className="skill-card">
              <h3>Web Technologies</h3>
              <ul>
                {(portfolioConfig.skills['Web Technologies'] || []).slice(0, 4).map((skill, idx) => (
                  <li key={idx}>{skill}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Experience</h2>
          <p>
            I have worked on various projects ranging from small business websites to large-scale
            applications. I'm always eager to learn new technologies and improve my craft.
          </p>
        </section>
      </div>
    </div>
  );
}

export default About;
