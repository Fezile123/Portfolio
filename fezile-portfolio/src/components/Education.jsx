import React from 'react';
import './Education.css';

const Education = () => {
  return (
    <section id="education" className="education">
      <h2>Education</h2>
      <div className="edu-list">
        <div className="edu-item">
          <div className="edu-icon">
            <i className="fas fa-university"></i>
          </div>
          <div className="edu-content">
            <h3>Bachelor of Science (Mathematical Sciences) ECP</h3>
            <p>Computer Science & Statistics | University of Limpopo</p>
            <span>2020 - 2024</span>
          </div>
        </div>
        <div className="edu-item">
          <div className="edu-icon">
            <i className="fas fa-school"></i>
          </div>
          <div className="edu-content">
            <h3>National Senior Certificate</h3>
            <p>Shanke Senior Secondary School</p>
            <span>2014 - 2019</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;