import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    "Java", "Python", "JavaScript", "HTML/CSS", "SQL", "MySQL",
    "React", "Git", "GitHub", "Power BI", "VS Code", "SAS"
  ];

  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, idx) => (
          <div className="skill-item" key={idx}>
            <span>{skill}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;