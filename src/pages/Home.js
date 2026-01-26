import React from 'react';
import { Link } from 'react-router-dom';
import Avatar from '../components/Avatar';
import Slider from '../components/Slider';
import { portfolioConfig } from '../config/portfolio';
import '../styles/Home.css';

function Home() {
  const sliderProjects = portfolioConfig.projects.map(project => ({
    ...project,
    icon: project.icon || '📱'
  }));

  return (
    <div className="home">
      <div className="hero">
        <Avatar />
        <h1>Hello it's me {portfolioConfig.name}</h1>
        <p className="tagline">{portfolioConfig.title} | {portfolioConfig.subtitle}</p>
        <Link to="/projects" className="cta-button">
          View My Work
        </Link>
      </div>
      
      <section className="intro-section">
        <h2>Hi, I'm a Developer</h2>
        <p>
          {portfolioConfig.summary}
        </p>
      </section>

      {/* Projects Slider */}
      <section className="slider-section">
        <h2>Featured Projects</h2>
        <Slider projects={sliderProjects} />
      </section>

      {/* About Preview Section */}
      <section className="preview-section">
        <h2>About Me</h2>
        <p>
          {portfolioConfig.bio}
        </p>
        <Link to="/about" className="preview-link">Learn More About Me →</Link>
      </section>

      {/* Skills Preview Section */}
      <section className="preview-section skills-preview">
        <h2>My Skills</h2>
        <div className="skills-preview-grid">
          <div className="skill-preview-card">
            <h3>Frontend</h3>
            <ul>
              <li>React</li>
              <li>JavaScript (ES6+)</li>
              <li>HTML & CSS</li>
              <li>Responsive Design</li>
            </ul>
          </div>
          <div className="skill-preview-card">
            <h3>Backend</h3>
            <ul>
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>RESTful APIs</li>
            </ul>
          </div>
          <div className="skill-preview-card">
            <h3>Tools</h3>
            <ul>
              <li>Git & GitHub</li>
              <li>VS Code</li>
              <li>npm</li>
              <li>Docker</li>
            </ul>
          </div>
        </div>
        <Link to="/skills" className="preview-link">View All Skills →</Link>
      </section>

      {/* Contact Preview Section */}
      <section className="preview-section contact-preview">
        <h2>Get In Touch</h2>
        <p>
          I'm always open to new opportunities and interesting projects. Feel free to reach out
          if you'd like to discuss a project or just want to say hello!
        </p>
        <div className="contact-info-preview">
          <div className="contact-item">
            <h4>Email</h4>
            <p><a href={`mailto:${portfolioConfig.email}`}>{portfolioConfig.email}</a></p>
          </div>
          <div className="contact-item">
            <h4>Phone</h4>
            <p><a href={`tel:${portfolioConfig.phone}`}>{portfolioConfig.phone}</a></p>
          </div>
          <div className="contact-item">
            <h4>Location</h4>
            <p>{portfolioConfig.location}</p>
          </div>
        </div>
        <Link to="/contact" className="preview-link">Send Me a Message →</Link>
      </section>
    </div>
  );
}

export default Home;
