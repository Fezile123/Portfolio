import React from 'react';
import './Certifications.css';

const Certifications = () => {
  const certs = [
    "Microsoft AI & Cybersecurity - NEMISA",
    "Introduction to Cybersecurity - Cisco",
    "Full Stack Development - FNB App Academy",
    "Web Development - Coursera"
  ];

  return (
    <section id="certifications" className="certifications">
      <h2>Certifications</h2>
      <div className="certs-grid">
        {certs.map((cert, idx) => (
          <div className="cert-item" key={idx}>
            <i className="fas fa-certificate"></i>
            <span>{cert}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;