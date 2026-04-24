import React from 'react';
import './BackToTop.css';

const BackToTop = ({ show }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button className={`back-to-top ${show ? 'show' : ''}`} onClick={scrollToTop}>
      <i className="fas fa-arrow-up"></i>
    </button>
  );
};

export default BackToTop;