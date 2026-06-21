import React, { useState } from 'react';
import detectionService from '../services/detectionService';
import RiskMeter from '../components/RiskMeter';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaLink, FaSearch, FaShieldAlt, FaInfoCircle, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const UrlDetection = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [scanTime, setScanTime] = useState(null);
  const [scanSteps, setScanSteps] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!url) {
      setError('Please provide a valid URL host to check.');
      return;
    }

    setError('');
    setResult(null);
    setLoading(true);

    const startTime = performance.now();

    // Rotate loader text stages for visual fidelity
    const stepMessages = [
      'Establishing connection to core scanner...',
      'Deconstructing URL parameters and hostname...',
      'Checking blacklisted domain databases...',
      'Evaluating subdomains and SSL protocols...',
      'Querying deep neural network classifiers...'
    ];

    let stepIdx = 0;
    setScanSteps(stepMessages[0]);
    const stepInterval = setInterval(() => {
      stepIdx++;
      if (stepIdx < stepMessages.length) {
        setScanSteps(stepMessages[stepIdx]);
      }
    }, 600);

    try {
      const res = await detectionService.scanUrl(url);
      
      const endTime = performance.now();
      const elapsed = Math.round(endTime - startTime) + ' ms';
      setScanTime(elapsed);
      
      // Delay slightly for visual effect
      setTimeout(() => {
        clearInterval(stepInterval);
        setResult(res.data);
        setLoading(false);
      }, 1000);

    } catch (err) {
      clearInterval(stepInterval);
      setLoading(false);
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while scanning URL. Ensure host structure is correct.');
    }
  };

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="border-bottom border-secondary border-opacity-10 pb-3 mb-4">
        <h2 className="text-white glow-text font-monospace mb-1">URL THREAT EVALUATOR</h2>
        <p className="text-muted small mb-0">Inspect web domains, certificate safety, and redirect rules in real-time.</p>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="row g-4">
        {/* Left Column: Form */}
        <div className="col-lg-5">
          <div className="cyber-card h-100">
            <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-3">
              SCAN CONTROL UNIT
            </h5>
            
            <form onSubmit={handleScan}>
              <div className="mb-4">
                <label className="form-label font-monospace text-cyan small mb-2">TARGET DOMAIN / URL</label>
                <div className="input-group">
                  <span className="input-group-text bg-dark border-secondary border-end-0 text-cyan">
                    <FaLink />
                  </span>
                  <input
                    type="text"
                    className="form-control cyber-input border-start-0"
                    placeholder="e.g. http://login-paypal-security.com"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    disabled={loading}
                    required
                  />
                </div>
                <div className="form-text text-muted small mt-2 font-monospace" style={{ fontSize: '0.75rem' }}>
                  Provide complete address protocol (HTTP/HTTPS) or a direct domain hostname.
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-cyber-primary w-100 py-3 font-monospace d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                <FaSearch />
                {loading ? 'RUNNING SCAN ENGINES...' : 'ANALYZE URL'}
              </button>
            </form>

            <div className="mt-4 pt-4 border-top border-secondary border-opacity-10">
              <h6 className="font-monospace text-cyan small mb-2">SCANNING PROTOCOLS LOGGED</h6>
              <ul className="list-unstyled font-monospace text-muted small mb-0" style={{ fontSize: '0.75rem' }}>
                <li className="mb-2">✔ Blacklisted domain index checking</li>
                <li className="mb-2">✔ Insecure port/HTTP protocol audits</li>
                <li className="mb-2">✔ Subdomain stacking & character analysis</li>
                <li className="mb-2">✔ Deep learning AI redirection match</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="col-lg-7">
          {loading ? (
            <div className="cyber-card h-100 d-flex align-items-center justify-content-center">
              <div className="text-center py-5">
                <LoadingSpinner message={scanSteps} />
              </div>
            </div>
          ) : result ? (
            /* Results Screen */
            <div className={`cyber-card h-100 ${result.status === 'SAFE' ? 'cyber-card-success' : 'cyber-card-danger'}`}>
              <div className="scanner-overlay"></div>
              
              <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-4 d-flex align-items-center justify-content-between">
                <span>INFERENCE REPORT</span>
                <span className="badge bg-dark border text-muted font-monospace py-1 px-2" style={{ fontSize: '0.75rem' }}>
                  LATENCY: {scanTime}
                </span>
              </h5>

              <div className="row align-items-center g-4">
                <div className="col-md-5">
                  <RiskMeter score={result.riskScore} />
                </div>
                
                <div className="col-md-7">
                  <div className="mb-3">
                    <span className="text-muted font-monospace small">TARGET VALUE:</span>
                    <p className="font-monospace text-break text-cyan fw-bold mb-0 mt-1">{url}</p>
                  </div>
                  
                  <div className="mb-3">
                    <span className="text-muted font-monospace small">SYSTEM DECISION:</span>
                    <div className="d-flex align-items-center gap-2 mt-1">
                      {result.status === 'SAFE' ? (
                        <span className="text-success fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaCheckCircle /> SECURE NODE (SAFE)
                        </span>
                      ) : (
                        <span className="text-danger fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaExclamationCircle className="pulse-indicator bg-danger" /> DANGER (PHISHING DETECTED)
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-muted font-monospace small">SCAN TIMEFRAME:</span>
                    <p className="text-light font-monospace small mb-0 mt-1">{new Date().toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Reasons */}
              <div className="mt-4 pt-3 border-top border-secondary border-opacity-10">
                <h6 className="font-monospace text-cyan small mb-3">FLAGGED INDICATORS &amp; REASONS</h6>
                {result.reasons && result.reasons.length > 0 ? (
                  <div className="d-flex flex-column gap-2">
                    {result.reasons.map((reason, idx) => (
                      <div key={idx} className="d-flex align-items-start gap-2 p-2 rounded" style={{ background: 'rgba(255, 0, 85, 0.05)', borderLeft: '3px solid var(--neon-pink)' }}>
                        <FaInfoCircle className="text-danger mt-1" style={{ minWidth: '14px' }} />
                        <span className="font-monospace text-light small">{reason}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="d-flex align-items-start gap-2 p-2 rounded" style={{ background: 'rgba(57, 255, 20, 0.05)', borderLeft: '3px solid var(--neon-green)' }}>
                    <FaCheckCircle className="text-success mt-1" />
                    <span className="font-monospace text-muted small">No malicious indicators matched. The target domain structure appears secure.</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Idle Screen */
            <div className="cyber-card h-100 d-flex flex-column align-items-center justify-content-center text-center py-5">
              <FaShieldAlt className="fs-1 text-cyan opacity-20 mb-3" />
              <h5 className="font-monospace text-muted">EVALUATOR STATUS: IDLE</h5>
              <p className="text-muted font-monospace small mx-auto" style={{ maxWidth: '400px' }}>
                System is waiting. Provide a target domain configuration in the left terminal to trigger scans.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UrlDetection;
