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
    { icon: "fab fa-github", link: "https://github.com/Fezile123", label: "GitHub" },
    { icon: "fab fa-linkedin-in", link: "https://www.linkedin.com/in/fezileamnisi/", label: "LinkedIn" },
    { icon: "fas fa-envelope", link: "mailto:fezilemnisi92@gmal.com", label: "Email" }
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
              <span className="logo-bracket"></span>
              <span className="logo-text">Fezile Mnisi</span>
              <span className="logo-bracket"></span>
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
              <li>
                <i className="fas fa-clock"></i>
                <span>Available for opportunities</span>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Newsletter</h3>
            <p className="newsletter-text">
              Subscribe to get updates about my latest projects and opportunities.
            </p>
            <form className="newsletter-form" onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing! I'll keep you updated.");
              e.target.reset();
            }}>
              <div className="newsletter-input">
                <i className="fas fa-envelope"></i>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  required
                />
                <button type="submit">
                  <i className="fas fa-paper-plane"></i>
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p>&copy; {currentYear} Fezile Mnisi. All rights reserved.</p>
            <div className="footer-bottom-links">
              <a href="#privacy">Privacy Policy</a>
              <span className="separator">|</span>
              <a href="#terms">Terms of Service</a>
              <span className="separator">|</span>
              <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Back to Top <i className="fas fa-arrow-up"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;