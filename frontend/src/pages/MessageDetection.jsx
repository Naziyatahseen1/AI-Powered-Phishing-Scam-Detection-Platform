import React, { useState } from 'react';
import detectionService from '../services/detectionService';
import RiskMeter from '../components/RiskMeter';
import AlertMessage from '../components/AlertMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import { FaCommentSlash, FaSearch, FaHistory, FaCheckCircle, FaExclamationTriangle, FaFilter } from 'react-icons/fa';

const MessageDetection = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [scanSteps, setScanSteps] = useState('');

  const handleScan = async (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setError('Please provide a message body to analyze.');
      return;
    }

    setError('');
    setResult(null);
    setLoading(true);

    const stepMessages = [
      'Ingesting SMS buffer...',
      'Deconstructing terms and content semantics...',
      'Matching tokens against dictionary indices...',
      'Querying scam pattern matching models...'
    ];

    let stepIdx = 0;
    setScanSteps(stepMessages[0]);
    const stepInterval = setInterval(() => {
      stepIdx++;
      if (stepIdx < stepMessages.length) {
        setScanSteps(stepMessages[stepIdx]);
      }
    }, 500);

    try {
      const res = await detectionService.scanMessage(message);
      
      setTimeout(() => {
        clearInterval(stepInterval);
        setResult(res.data);
        setLoading(false);
      }, 1000);

    } catch (err) {
      clearInterval(stepInterval);
      setLoading(false);
      console.error(err);
      setError(err.response?.data?.message || 'Error occurred while scanning message. Ensure backend connection is active.');
    }
  };

  return (
    <div className="container-fluid p-4">
      {/* Header */}
      <div className="border-bottom border-secondary border-opacity-10 pb-3 mb-4">
        <h2 className="text-white glow-text font-monospace mb-1">SMS &amp; SCAM MESSAGE SCANNERS</h2>
        <p className="text-muted small mb-0">Deconstruct SMS messages, alert contents, or copy-paste text blocks to audit spam markers.</p>
      </div>

      <AlertMessage type="danger" message={error} onClose={() => setError('')} />

      <div className="row g-4">
        {/* Left Column: Form */}
        <div className="col-lg-6">
          <div className="cyber-card h-100">
            <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-3">
              SMS INGESTION CONSOLE
            </h5>
            
            <form onSubmit={handleScan}>
              <div className="mb-4">
                <label className="form-label font-monospace text-cyan small mb-2">RAW MESSAGE TEXT BUFFER</label>
                <textarea
                  className="form-control cyber-input font-monospace"
                  placeholder="Paste SMS alert message contents, chat text, or prize notifications..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={loading}
                  rows="8"
                  style={{ resize: 'none' }}
                  required
                ></textarea>
                <div className="d-flex justify-content-between mt-2 text-muted small font-monospace" style={{ fontSize: '0.75rem' }}>
                  <span>AUDITING MODEL: HEURISTICS + NLP DICTIONARY</span>
                  <span>{message.length} characters</span>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-cyber-primary w-100 py-3 font-monospace d-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                <FaSearch />
                {loading ? 'COMPILING DICTIONARY MATCHES...' : 'ANALYZE MESSAGE'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="col-lg-6">
          {loading ? (
            <div className="cyber-card h-100 d-flex align-items-center justify-content-center">
              <div className="text-center py-5">
                <LoadingSpinner message={scanSteps} />
              </div>
            </div>
          ) : result ? (
            /* Results */
            <div className={`cyber-card h-100 ${result.status === 'SAFE' ? 'cyber-card-success' : 'cyber-card-danger'}`}>
              <div className="scanner-overlay"></div>
              
              <h5 className="font-monospace text-cyan border-bottom border-secondary border-opacity-10 pb-2 mb-4 d-flex align-items-center justify-content-between">
                <span>SCAM DETECTOR REPORT</span>
                <span className="badge bg-dark border text-muted font-monospace py-1 px-2" style={{ fontSize: '0.75rem' }}>
                  CORE MODEL v1.2
                </span>
              </h5>

              <div className="row align-items-center g-4">
                <div className="col-md-5">
                  <RiskMeter score={result.riskScore} />
                </div>
                
                <div className="col-md-7">
                  <div className="mb-3">
                    <span className="text-muted font-monospace small">THREAT EFFICACY:</span>
                    <div className="d-flex align-items-center gap-2 mt-1">
                      {result.status === 'SAFE' ? (
                        <span className="text-success fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaCheckCircle /> NO THREATS FOUND (SAFE)
                        </span>
                      ) : (
                        <span className="text-danger fw-bold d-flex align-items-center gap-1 font-monospace">
                          <FaExclamationTriangle className="pulse-indicator bg-danger" /> SCAM THREAT IDENTIFIED
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mb-3">
                    <span className="text-muted font-monospace small">RISK MULTIPLIER:</span>
                    <p className="font-monospace text-light small mb-0 mt-1">
                      Calculated {result.riskScore}% risk based on {result.keywordsFound?.length || 0} vocabulary trigger matches.
                    </p>
                  </div>

                  <div>
                    <span className="text-muted font-monospace small">AUDITED TIMESTAMP:</span>
                    <p className="text-light font-monospace small mb-0 mt-1">{new Date().toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Keywords Found */}
              <div className="mt-4 pt-3 border-top border-secondary border-opacity-10">
                <h6 className="font-monospace text-cyan small mb-3">SCAM KEYWORDS IDENTIFIED</h6>
                {result.keywordsFound && result.keywordsFound.length > 0 ? (
                  <div className="d-flex flex-wrap gap-2">
                    {result.keywordsFound.map((kw, idx) => (
                      <span key={idx} className="badge badge-threat font-monospace px-3 py-2 fs-7">
                        <FaFilter className="me-1 small" /> {kw}
                      </span>
                    ))}
                  </div>
                ) : (
                  <div className="p-2 rounded text-success border border-success border-opacity-25 font-monospace small" style={{ background: 'rgba(57, 255, 20, 0.03)' }}>
                    ✔ No registered scam terminology matched.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Idle Screen */
            <div className="cyber-card h-100 d-flex flex-column align-items-center justify-content-center text-center py-5">
              <FaCommentSlash className="fs-1 text-cyan opacity-20 mb-3" />
              <h5 className="font-monospace text-muted">DETECTOR STATUS: IDLE</h5>
              <p className="text-muted font-monospace small mx-auto" style={{ maxWidth: '400px' }}>
                System is waiting. Ingest target alert text in the left console to trigger analysis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageDetection;
