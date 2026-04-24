import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Experience", link: "#experience" },
    { name: "Education", link: "#education" },
    { name: "Certifications", link: "#certifications" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" }
  ];

  const socialLinks = [
    { icon: "fab fa-github", link: "https://github.com/fezilemnisi", label: "GitHub" },
    { icon: "fab fa-linkedin-in", link: "https://linkedin.com/in/fezile-mnisi", label: "LinkedIn" },
    { icon: "fas fa-envelope", link: "mailto:fezilemnisi92@gmail.com", label: "Email" }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-text">Fezile Mnisi</span>
            </div>
            <p className="footer-description">
              Computer Science & Statistics Graduate passionate about building innovative 
              digital solutions and solving real-world problems through technology.
            </p>
            <div className="footer-social">
              {socialLinks.map((social, idx) => (
                <a 
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label={social.label}
                >
                  <i className={social.icon}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <button onClick={() => scrollToSection(link.link.substring(1))}>
                    <i className="fas fa-chevron-right"></i>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <ul className="contact-info">
              <li>
                <i className="fas fa-envelope"></i>
                <a href="mailto:fezilemnisi92@gmail.com">fezilemnisi92@gmail.com</a>
              </li>
              <li>
                <i className="fas fa-phone-alt"></i>
                <a href="tel:+27794861515">+27 79 486 1515</a>
              </li>
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <span>South Africa</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Fezile Mnisi. All rights reserved.</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="back-to-top-btn">
              Back to Top <i className="fas fa-arrow-up"></i>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;