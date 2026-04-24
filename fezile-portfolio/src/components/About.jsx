import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <h2>About Me</h2>
      <div className="about-grid">
        <div className="about-card">
          <i className="fas fa-graduation-cap"></i>
          <h3>Education</h3>
          <p>BSc Mathematical Sciences</p>
          <span>Computer Science & Statistics</span>
        </div>
        <div className="about-card">
          <i className="fas fa-code"></i>
          <h3>Development</h3>
          <p>Full Stack Development</p>
          <span>React, Node.js, Python</span>
        </div>
        <div className="about-card">
          <i className="fas fa-chart-line"></i>
          <h3>Analytics</h3>
          <p>Data Analysis</p>
          <span>Power BI, SQL, SAS</span>
        </div>
      </div>
      <p className="about-text">
        Detail-oriented Computer Science and Statistics graduate with strong interest in technology, 
        data, and systems development. Eager to contribute to innovative projects and grow within the tech industry.
      </p>
    </section>
  );
};

export default About;