import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import logo from '../assets/logo.svg';
import { FaSignOutAlt, FaUserShield, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-dark" style={{
      background: 'rgba(5, 11, 20, 0.85)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0, 240, 255, 0.15)',
      zIndex: 1030
    }}>
      <div className="container-fluid px-4">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <img src={logo} alt="PhishGuard Logo" width="32" height="32" className="d-inline-block align-text-top" />
          <span className="font-monospace fw-bold text-cyan glow-text" style={{ letterSpacing: '1px' }}>
            PHISHGUARD<span className="text-white">AI</span>
          </span>
        </Link>
        
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-3">
            {!isAuthenticated ? (
              <>
                <li className="nav-item">
                  <a className="nav-link" href="#about">About Platform</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#features">Features</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#benefits">Benefits</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#accuracy">Detection Model</a>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/detect/url">Scan URL</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/detect/message">Scan Message</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/detect/email">Scan Email</NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/history">History</NavLink>
                </li>
                {user?.role === 'ADMIN' && (
                  <li className="nav-item">
                    <NavLink className="nav-link text-info" to="/admin">Admin Console</NavLink>
                  </li>
                )}
              </>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="btn btn-cyber-outline py-2 px-4 text-decoration-none">
                  Login
                </Link>
                <Link to="/register" className="btn btn-cyber-primary py-2 px-4 text-decoration-none">
                  Register
                </Link>
              </>
            ) : (
              <div className="d-flex align-items-center gap-3">
                <div className="d-flex align-items-center gap-2 border border-info rounded-pill py-1 px-3" style={{ background: 'rgba(0, 240, 255, 0.05)' }}>
                  {user?.role === 'ADMIN' ? (
                    <FaUserShield className="text-info" />
                  ) : (
                    <FaUser className="text-cyan" />
                  )}
                  <span className="text-light font-monospace small" style={{ fontSize: '0.85rem' }}>
                    {user?.name}
                  </span>
                  <span className="badge rounded-pill bg-info text-dark fw-bold px-2 py-0.5" style={{ fontSize: '0.7rem' }}>
                    {user?.role}
                  </span>
                </div>
                <button onClick={handleLogout} className="btn btn-outline-danger d-flex align-items-center gap-2 border-0" style={{ transition: 'var(--transition)' }}>
                  <FaSignOutAlt />
                  <span className="d-none d-lg-inline">Disconnect</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
