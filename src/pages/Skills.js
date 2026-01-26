import React from 'react';
import { portfolioConfig } from '../config/portfolio';
import '../styles/Skills.css';

function Skills() {
  const skillCategories = [
    {
      category: 'Data Analysis and Visualization',
      skills: (portfolioConfig.skills['Data Analysis and Visualization'] || []).map(skill => ({ name: skill, level: 90 }))
    },
    {
      category: 'Programming Languages',
      skills: (portfolioConfig.skills['Programming Languages'] || []).map(skill => ({ name: skill, level: 88 }))
    },
    {
      category: 'Data Science & AI',
      skills: (portfolioConfig.skills['Data Science & AI'] || []).map(skill => ({ name: skill, level: 90 }))
    },
    {
      category: 'Web Technologies',
      skills: (portfolioConfig.skills['Web Technologies'] || []).map(skill => ({ name: skill, level: 85 }))
    },
    {
      category: 'Tools & Databases',
      skills: (portfolioConfig.skills['Tools & Databases'] || []).map(skill => ({ name: skill, level: 80 }))
    },
    {
      category: 'Soft Skills',
      skills: (portfolioConfig.skills['Soft Skills'] || []).map(skill => ({ name: skill, level: 85 }))
    }
  ];

  return (
    <div className="skills">
      <div className="skills-header">
        <h1>My Skills</h1>
        <p>A comprehensive overview of my technical expertise and professional abilities</p>
      </div>

      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category">
            <h2>{category.category}</h2>
            <div className="skills-list">
              {category.skills.map((skill, skillIndex) => (
                <div key={skillIndex} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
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
        ))}
      </div>

      <div className="skills-summary">
        <h2>Summary</h2>
        <p>
          I have expertise in data science, AI/ML, and full-stack development with strong 
          foundations in Python, JavaScript, and SQL. Proficient in building intelligent systems, 
          deploying production-grade AI solutions, and creating responsive web applications. 
          I value clean code, continuous learning, and effective collaboration.
        </p>
      </div>
    </div>
  );
}

export default Skills;
