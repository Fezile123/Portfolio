import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "My-Superhero-App",
      description: "An interactive web application that showcases superhero characters with their powers, abilities, and backstories. Built as part of the FNB App Academy program, this project demonstrates modern web development practices and responsive design principles.",
      tech: "HTML , CSS",
      icon: "fas fa-rocket"
    },
    {
      title: "Pine-City-Zoo",
      description: "A comprehensive zoo management website featuring animal exhibits, visitor information, ticket booking system, and educational resources about wildlife conservation. This project focused on creating an engaging user experience with intuitive navigation.",
      tech: "HTML , CSS",
      icon: "fas fa-tree"
    },
    {
      title: "Basic-Calculator",
      description: "A fully functional calculator application that performs basic arithmetic operations including addition, subtraction, multiplication, and division. Features a clean, user-friendly interface with real-time input validation and error handling.",
      tech: "HTML , CSS , JavaScript",
      icon: "fas fa-calculator"
    }
  ];

  return (
    <section id="projects" className="projects">
      <h2>Popular Projects</h2>
      <div className="projects-grid">
        {projects.map((project, idx) => (
          <div className="project-card" key={idx}>
            <div className="project-header">
              <i className={project.icon}></i>
              <h3>{project.title}</h3>
            </div>
            <p className="project-description">{project.description}</p>
            <div className="project-footer">
              <span className="project-tech">
                <i className="fab fa-html5"></i> {project.tech}
              </span>
              {project.stars > 0 && (
                <span className="project-stars">
                  <i className="fas fa-star"></i> {project.stars}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;