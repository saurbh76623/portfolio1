import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import '../styles/Projects.css';

function Projects() {
  const projects = portfolioConfig.projects;

  return (
    <div className="projects">
      <h1>My Projects</h1>
      <p className="projects-intro">
        Here are some of the projects I've worked on. Each project represents my passion for creating
        quality web applications.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="technologies">
              {project.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
            <a href={project.link} className="project-link">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
