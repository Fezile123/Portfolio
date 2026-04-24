import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Processing Level 1 Technician",
      company: "BARC SA",
      period: "Nov 2024 - Sep 2025",
      duties: ["Data entry into LIMS", "Equipment calibration", "QC checks", "Sample preparation"]
    },
    {
      title: "Lab Assistant",
      company: "University of Limpopo",
      period: "Feb 2024 - May 2024",
      duties: ["IT support", "Equipment maintenance", "Student assistance", "Inventory management"]
    }
  ];

  return (
    <section id="experience" className="experience">
      <h2>Experience</h2>
      <div className="exp-list">
        {experiences.map((exp, idx) => (
          <div className="exp-item" key={idx}>
            <div className="exp-header">
              <div>
                <h3>{exp.title}</h3>
                <div className="exp-company">{exp.company}</div>
              </div>
              <div className="exp-period">{exp.period}</div>
            </div>
            <div className="exp-duties">
              {exp.duties.map((duty, i) => (
                <span key={i} className="duty-tag">{duty}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;