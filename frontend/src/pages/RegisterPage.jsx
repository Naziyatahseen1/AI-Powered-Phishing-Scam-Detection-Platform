import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import AlertMessage from '../components/AlertMessage';
import logo from '../assets/logo.svg';
import { FaUser, FaEnvelope, FaLock, FaUserPlus } from 'react-icons/fa';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { register, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    const result = await register(name, email, password);
    setSubmitting(false);

    if (result.success) {
      setSuccess('Registration successful! Redirecting to secure login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)', padding: '2rem 0' }}>
      <div className="w-100" style={{ maxWidth: '480px' }}>
        
        <div className="text-center mb-4">
          <img src={logo} alt="PhishGuard Logo" width="60" height="60" className="mb-2 animate-pulse" />
          <h2 className="glow-text text-cyan font-monospace">INITIALIZE NODE</h2>
          <p className="text-muted font-monospace small">Register new key credentials into secure registry</p>
        </div>

        <div className="cyber-card">
          <div className="scanner-overlay"></div>
          
          <form onSubmit={handleSubmit}>
            <AlertMessage type="danger" message={error} onClose={() => setError('')} />
            <AlertMessage type="success" message={success} />

            <div className="mb-3">
              <label className="form-label font-monospace text-cyan small">USER IDENTIFIER / NAME</label>
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary border-end-0 text-cyan">
                  <FaUser />
                </span>
                <input
                  type="text"
                  className="form-control cyber-input border-start-0"
                  placeholder="Operator Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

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
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label font-monospace text-cyan small">VERIFY ACCESS PASSKEY</label>
              <div className="input-group">
                <span className="input-group-text bg-dark border-secondary border-end-0 text-cyan">
                  <FaLock />
                </span>
                <input
                  type="password"
                  className="form-control cyber-input border-start-0"
                  placeholder="Confirm passkey"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-cyber-primary w-100 d-flex align-items-center justify-content-center gap-2 py-2"
              disabled={submitting}
            >
              <FaUserPlus />
              {submitting ? 'COMPILING PARAMETERS...' : 'INITIALIZE NODE'}
            </button>
          </form>
        </div>

        <div className="text-center mt-3 font-monospace small text-muted">
          Already registered? <Link to="/login" className="text-cyan text-decoration-none hover-cyan">Access active terminal</Link>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;
