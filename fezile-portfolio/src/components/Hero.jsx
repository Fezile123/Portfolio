import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Available for opportunities
        </div>
        <h1 className="hero-title">
          Fezile Mnisi
          <span className="hero-subtitle-text">Computer Science & Statistics Graduate</span>
        </h1>
        <p className="hero-description">
          Building digital solutions with code and data. Passionate about creating impactful 
          applications and solving real-world problems through technology.
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}>
            View Work
          </button>
          <button className="btn-outline" onClick={() => {
            const cv = `Fezile Mnisi - Computer Science & Statistics Graduate\n\nExperience:\n- Processing Technician at BARC SA (2024-2025)\n- Lab Assistant at University of Limpopo (2024)\n\nEducation:\n- BSc Mathematical Sciences (CS & Statistics) - University of Limpopo\n\nSkills:\nJava, Python, JavaScript, SQL, React, Git, Power BI`;
            const blob = new Blob([cv], { type: 'text/plain' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'Fezile_Mnisi_CV.txt';
            link.click();
          }}>
            Resume
          </button>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-value">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">10+</div>
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">5+</div>
            <div className="stat-label">Certifications</div>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="code-block">
          <div className="code-line">{`<Developer>`}</div>
          <div className="code-line indent">{`name = "Fezile Mnisi"`}</div>
          <div className="code-line indent">{`role = "Full Stack Developer"`}</div>
          <div className="code-line indent">{`passion = ["Code", "Data", "Innovation"]`}</div>
          <div className="code-line">{`</Developer>`}</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;