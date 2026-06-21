import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AlertMessage from '../components/AlertMessage';
import logo from '../assets/logo.svg';
import { FaEnvelope, FaLock, FaSignInAlt } from 'react-icons/fa';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/dashboard";

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all credentials.');
      return;
    }

    setSubmitting(true);
    const result = await login(email, password, rememberMe);
    setSubmitting(false);

    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="w-100" style={{ maxWidth: '450px' }}>
        
        <div className="text-center mb-4">
          <img src={logo} alt="PhishGuard Logo" width="60" height="60" className="mb-2 animate-pulse" />
          <h2 className="glow-text text-cyan font-monospace">ACCESS TERMINAL</h2>
          <p className="text-muted font-monospace small">Verify identity to establish secure link</p>
        </div>

        <div className="cyber-card">
          <div className="scanner-overlay"></div>
          
          <form onSubmit={handleSubmit}>
            <AlertMessage type="danger" message={error} onClose={() => setError('')} />

            <div className="mb-3">
              <label className="form-label font-monospace text-cyan small">SECURE EMAIL ADDRESS</label>
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary border-end-0 text-cyan">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="form-control cyber-input border-start-0"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label font-monospace text-cyan small">ACCESS PASSKEY</label>
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary border-end-0 text-cyan">
                  <FaLock />
                </span>
                <input
                  type="password"
                  className="form-control cyber-input border-start-0"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between mb-4">
              <div className="form-check">
                <input
                  type="checkbox"
                  className="form-check-input bg-dark border-secondary"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  disabled={submitting}
                />
                <label className="form-check-label text-muted font-monospace small" htmlFor="rememberMe">
                  Remember terminal
                </label>
              </div>
              <a href="#forgot" className="text-cyan text-decoration-none font-monospace small hover-cyan">
                Recover passkey?
              </a>
            </div>

            <button
              type="submit"
              className="btn btn-cyber-primary w-100 d-flex align-items-center justify-content-center gap-2 py-2"
              disabled={submitting}
            >
              <FaSignInAlt />
              {submitting ? 'ESTABLISHING CONNECTION...' : 'ESTABLISH LINK'}
            </button>
          </form>
        </div>

        <div className="text-center mt-3 font-monospace small text-muted">
          New node? <Link to="/register" className="text-cyan text-decoration-none hover-cyan">Register key credentials</Link>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
