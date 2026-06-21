import React, { useState } from 'react';
import detectionService from '../services/detectionService';
import RiskMeter from '../components/RiskMeter';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaEnvelopeOpenText, FaSearch, FaShieldAlt, FaInfoCircle, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const EmailDetection = () => {
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [scanSteps, setScanSteps] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !content.trim()) {
      setError('Please fill in both the email subject and content body fields.');
      return;
    }

    setError('');
    setResult(null);
    setLoading(true);

    const stepMessages = [
      'Extracting email subject header...',
      'Deconstructing content syntax and structures...',
      'Analyzing text patterns for urgency language...',
      'Scanning for sensitive credentials requests...',
      'Running AI transformer classifier models...'
    ];

    let stepIdx = 0;
    setScanSteps(stepMessages[0]);
    const stepInterval = setInterval(() => {
      stepIdx++;
      if (stepIdx < stepMessages.length) {
        setScanSteps(stepMessages[stepIdx]);
      }
    }, 550);

    try {
      const res = await detectionService.scanEmail(subject, content);
      
      setTimeout(() => {
        clearInterval(stepInterval);
        setResult(res.data);
        setLoading(false);
      }, 1000);

    } catch (err) {
      clearInterval(stepInterval);
      setLoading(false);
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while scanning email. Ensure backend server is running.');
    }
  };

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="border-bottom border-secondary border-opacity-10 pb-3 mb-4">
        <h2 className="text-white glow-text font-monospace mb-1">EMAIL PHISHING EXAMINER</h2>
        <p className="text-muted small mb-0">Audit email templates, copy headers/body, and check for social engineering flags.</p>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="row g-4">
        {/* Left Column: Form */}
        <div className="col-lg-6">
          <div className="cyber-card h-100">
            <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-3">
              EMAIL BODY PARSER
            </h5>
            
            <form onSubmit={handleScan}>
              <div className="mb-3">
                <label className="form-label font-monospace text-cyan small mb-2">EMAIL SUBJECT LINE</label>
                <input
                  type="text"
                  className="form-control cyber-input font-monospace"
                  placeholder="e.g. Urgent: Update your billing credentials immediately"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label font-monospace text-cyan small mb-2">EMAIL BODY CONTENT</label>
                <textarea
                  className="form-control cyber-input font-monospace"
                  placeholder="Paste the full body text of the suspicious email here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  disabled={loading}
                  rows="7"
                  style={{ resize: 'none' }}
                  required
                ></textarea>
                <div className="form-text text-muted small mt-2 font-monospace" style={{ fontSize: '0.75rem' }}>
                  Provide plain text content. Links, headers, and signatures will be parsed.
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-cyber-primary w-100 py-3 font-monospace d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                <FaSearch />
                {loading ? 'ANALYZING EMAIL SIGNATURES...' : 'ANALYZE EMAIL'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Output */}
        <div className="col-lg-6">
          {loading ? (
            <div className="cyber-card h-100 d-flex align-items-center justify-content-center">
              <div className="text-center py-5">
                <LoadingSpinner message={scanSteps} />
              </div>
            </div>
          ) : result ? (
            /* Result Panel */
            <div className={`cyber-card h-100 ${result.status === 'SAFE' ? 'cyber-card-success' : 'cyber-card-danger'}`}>
              <div className="scanner-overlay"></div>
              
              <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-4 d-flex align-items-center justify-content-between">
                <span>PHISHING INFECT REPORT</span>
                <span className="badge bg-dark border text-muted font-monospace py-1 px-2" style={{ fontSize: '0.75rem' }}>
                  NLP ANALYZER v1.0
                </span>
              </h5>

              <div className="row align-items-center g-4">
                <div className="col-md-5">
                  <RiskMeter score={result.riskScore} />
                </div>
                
                <div className="col-md-7">
                  <div className="mb-3">
                    <span className="text-muted font-monospace small">THREAT SEVERITY:</span>
                    <div className="d-flex align-items-center gap-2 mt-1">
                      {result.status === 'SAFE' ? (
                        <span className="text-success fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaCheckCircle /> SAFE (NO PHISHING INCIDENT)
                        </span>
                      ) : result.riskScore >= 75 ? (
                        <span className="text-danger fw-bold d-flex align-items-center gap-1 font-monospace glow-text-pink">
                          <FaExclamationCircle className="pulse-indicator bg-danger" /> CRITICAL (HIGH THREAT LEVEL)
                        </span>
                      ) : (
                        <span className="text-warning fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaInfoCircle className="pulse-indicator bg-warning" /> MEDIUM RISK ALERT
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="text-muted font-monospace small">AI CONFIDENCE SUMMARY:</span>
                    <p className="font-monospace text-light small mb-0 mt-1">
                      Calculated {result.riskScore}% threat multiplier. Identified {result.reasons?.length || 0} social engineering markers.
                    </p>
                  </div>

                  <div>
                    <span className="text-muted font-monospace small">SCAN TIMESTAMP:</span>
                    <p className="text-light font-monospace small mb-0 mt-1">{new Date().toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Reasons */}
              <div className="mt-4 pt-3 border-top border-secondary border-opacity-10">
                <h6 className="font-monospace text-cyan small mb-3">AI THREAT INDICATORS EXPLANATION</h6>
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
                  <div className="p-2 rounded text-success border border-success border-opacity-25 font-monospace small" style={{ background: 'rgba(57, 255, 20, 0.03)' }}>
                    ✔ Heuristic and AI models detected zero social engineering indicators. Subject and body appear legitimate.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Idle Screen */
            <div className="cyber-card h-100 d-flex flex-column align-items-center justify-content-center text-center py-5">
              <FaEnvelopeOpenText className="fs-1 text-cyan opacity-20 mb-3" />
              <h5 className="font-monospace text-muted">DETECTOR STATUS: IDLE</h5>
              <p className="text-muted font-monospace small mx-auto" style={{ maxWidth: '400px' }}>
                System is waiting. Paste mail headers and text inside the left console to trigger analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailDetection;
