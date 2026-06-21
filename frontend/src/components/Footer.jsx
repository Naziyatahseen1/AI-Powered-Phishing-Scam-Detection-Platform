import React from 'react';
import { FaShieldAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-4 mt-auto border-top font-monospace" style={{
      background: 'rgba(5, 11, 20, 0.95)',
      borderColor: 'rgba(0, 240, 255, 0.1)',
      fontSize: '0.85rem'
    }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <span className="text-muted">© 2026 PhishGuard AI. Final Year Engineering Project.</span>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end align-items-center gap-3">
              <span className="text-cyan d-flex align-items-center gap-1">
                <FaShieldAlt className="glow-text" /> Core Guard Active
              </span>
              <a href="#privacy" className="text-muted text-decoration-none hover-cyan">Privacy Policy</a>
              <a href="#terms" className="text-muted text-decoration-none hover-cyan">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hover-cyan:hover {
          color: var(--neon-cyan) !important;
          text-shadow: 0 0 5px rgba(0, 240, 255, 0.3);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
