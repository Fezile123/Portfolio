import React from 'react';
import './Strengths.css';

const Strengths = () => {
  const strengths = [
    "Communication", "Teamwork", "Problem Solving", "Quick Learner",
    "Adaptable", "Attention to Detail", "Time Management"
  ];

  return (
    <section className="strengths">
      <h2>Strengths</h2>
      <div className="strengths-grid">
        {strengths.map((strength, idx) => (
          <div className="strength-item" key={idx}>
            <i className="fas fa-check"></i>
            <span>{strength}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Strengths;