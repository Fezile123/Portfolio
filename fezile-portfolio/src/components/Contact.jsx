import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const contactInfo = [
    { icon: "fas fa-envelope", label: "Email Me", value: "fezilemnisi92@gmail.com", link: "mailto:fezilemnisi92@gmail.com" },
    { icon: "fas fa-phone-alt", label: "Call Me", value: "+27 79 486 1515", link: "tel:+27794861515" },
    { icon: "fab fa-linkedin", label: "LinkedIn", value: "linkedin.com/in/fezileamnisi", link: "https://www.linkedin.com/in/fezileamnisi/" },
    { icon: "fab fa-github", label: "GitHub", value: "github.com/fezile123", link: "https://github.com/Fezile123" }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');

    const formData = new FormData(e.target);
    
    try {
      const response = await fetch('https://formspree.io/f/mzdyyqkb', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setIsSubmitted(true);
        e.target.reset();
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setErrorMessage('Something went wrong. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Failed to send. Please email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2>Get In Touch</h2>
      <div className="contact-container">
        <div className="contact-info">
          {contactInfo.map((info, idx) => (
            <div className="contact-card" key={idx}>
              <i className={info.icon}></i>
              <h3>{info.label}</h3>
              <a href={info.link} target={info.link.includes("http") ? "_blank" : "_self"} rel="noopener noreferrer">
                {info.value}
              </a>
            </div>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              required
              disabled={isSubmitting}
            ></textarea>
          </div>
          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Sending...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane"></i> Send Message
              </>
            )}
          </button>
          
          {isSubmitted && (
            <div className="success-message">
              <i className="fas fa-check-circle"></i> Message sent successfully! I'll get back to you soon.
            </div>
          )}
          
          {errorMessage && (
            <div className="error-message">
              <i className="fas fa-exclamation-circle"></i> {errorMessage}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;