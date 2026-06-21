import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaShieldAlt, FaHistory, FaUserShield, FaLink, FaEnvelopeOpenText, FaCommentSlash, FaChartBar } from 'react-icons/fa';

const Sidebar = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="d-none d-md-flex flex-column p-3 border-end" style={{
      minWidth: '250px',
      maxWidth: '250px',
      minHeight: 'calc(100vh - 69px)',
      borderColor: 'rgba(0, 240, 255, 0.15)',
      background: 'linear-gradient(180deg, rgba(8, 16, 32, 0.95) 0%, rgba(4, 8, 16, 0.98) 100%)',
    }}>
      <div className="mb-4 mt-2">
        <p className="text-uppercase text-muted font-monospace small px-2 mb-2" style={{ letterSpacing: '1.5px', fontSize: '0.7rem' }}>
          Threat Scanners
        </p>
        <NavLink to="/detect/url" className="sidebar-link">
          <FaLink className="text-cyan" />
          <span>Analyze URL</span>
        </NavLink>
        <NavLink to="/detect/message" className="sidebar-link">
          <FaCommentSlash className="text-cyan" />
          <span>Scam Message</span>
        </NavLink>
        <NavLink to="/detect/email" className="sidebar-link">
          <FaEnvelopeOpenText className="text-cyan" />
          <span>Email Phishing</span>
        </NavLink>
      </div>

      <div className="mb-4">
        <p className="text-uppercase text-muted font-monospace small px-2 mb-2" style={{ letterSpacing: '1.5px', fontSize: '0.7rem' }}>
          Analytics & Logs
        </p>
        <NavLink to="/dashboard" className="sidebar-link">
          <FaChartBar className="text-cyan" />
          <span>User Dashboard</span>
        </NavLink>
        <NavLink to="/history" className="sidebar-link">
          <FaHistory className="text-cyan" />
          <span>Scan Logs</span>
        </NavLink>
      </div>

      {user?.role === 'ADMIN' && (
        <div className="mt-2">
          <p className="text-uppercase text-info font-monospace small px-2 mb-2" style={{ letterSpacing: '1.5px', fontSize: '0.7rem' }}>
            Control Center
          </p>
          <NavLink to="/admin" className="sidebar-link">
            <FaUserShield className="text-info" />
            <span className="text-info fw-bold">Admin Console</span>
          </NavLink>
        </div>
      )}

      <div className="mt-auto pt-3 border-top border-secondary border-opacity-10 text-center font-monospace text-muted small" style={{ fontSize: '0.7rem' }}>
        <FaShieldAlt className="text-cyan glow-text me-1" /> Core Engine v1.0.0
      </div>
    </div>
  );
};

export default Sidebar;
