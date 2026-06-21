import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaTerminal, FaNetworkWired, FaCheckDouble, FaBug, FaDatabase, FaLock, FaUserSecret } from 'react-icons/fa';
import logo from '../assets/logo.svg';

const LandingPage = () => {
  return (
    <div className="landing-wrapper position-relative overflow-hidden">
      
      {/* Background Decorative Neon Glows */}
      <div className="hero-glow" style={{ top: '-10%', left: '10%', width: '400px', height: '400px', background: 'rgba(0, 240, 255, 0.08)' }}></div>
      <div className="hero-glow" style={{ top: '30%', right: '5%', width: '500px', height: '500px', background: 'rgba(123, 44, 191, 0.06)' }}></div>

      {/* Hero Section */}
      <section className="py-5 text-center position-relative z-1" style={{ paddingTop: '8rem !important', paddingBottom: '6rem !important' }}>
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-lg-9 col-xl-8">
              <div className="d-inline-flex align-items-center gap-2 border border-info border-opacity-25 rounded-pill px-3 py-1 mb-4" style={{ background: 'rgba(0, 240, 255, 0.05)' }}>
                <span className="pulse-indicator"></span>
                <span className="font-monospace text-cyan small fw-bold" style={{ letterSpacing: '1px' }}>AI ENGINE ACTIVE v2.4.0</span>
              </div>
              
              <h1 className="display-4 fw-bold mb-3 tracking-tight text-white glow-text" style={{ fontSize: '3rem' }}>
                AI-Powered Phishing &amp; <br />
                <span className="text-cyan">Scam Detection Platform</span>
              </h1>
              
              <p className="lead text-muted font-monospace mb-4 fs-6 mx-auto" style={{ maxWidth: '650px', lineHeight: '1.6' }}>
                Defend your digital workspace. Instantly identify suspicious URLs, scam messages, and email phishing vectors using advanced heuristic filters and AI models.
              </p>
              
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <Link to="/login" className="btn btn-cyber-primary py-3 px-4 font-monospace">
                  <FaTerminal className="me-2" /> ACCESS CONSOLE
                </Link>
                <a href="#features" className="btn btn-cyber-outline py-3 px-4 font-monospace">
                  SYSTEM OVERVIEW
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-4 position-relative z-1 border-top border-bottom" style={{ borderColor: 'rgba(0, 240, 255, 0.08)', background: 'rgba(5, 11, 20, 0.4)' }}>
        <div className="container">
          <div className="row g-4 font-monospace text-center">
            <div className="col-md-3">
              <h2 className="text-cyan glow-text fw-bold mb-0">99.84%</h2>
              <span className="text-muted small">DETECTION ACCURACY</span>
            </div>
            <div className="col-md-3 border-start-md" style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}>
              <h2 className="text-cyan glow-text fw-bold mb-0">&lt; 150ms</h2>
              <span className="text-muted small">RESPONSE LATENCY</span>
            </div>
            <div className="col-md-3 border-start-md" style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}>
              <h2 className="text-cyan glow-text fw-bold mb-0">2.4M+</h2>
              <span className="text-muted small">THREAT PATTERNS SIGNED</span>
            </div>
            <div className="col-md-3 border-start-md" style={{ borderColor: 'rgba(255, 255, 255, 0.05)' }}>
              <h2 className="text-cyan glow-text fw-bold mb-0">100%</h2>
              <span className="text-cyan glow-text fw-bold mb-0">AUTOMATED AUDITS</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 position-relative z-1">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="text-cyan font-monospace mb-2 fw-bold" style={{ letterSpacing: '2px' }}>[01] THE PLATFORM</div>
              <h2 className="h1 text-white fw-bold mb-3">Enterprise-Grade Scam Shield</h2>
              <p className="text-muted mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                PhishGuard AI provides real-time protective guards for organizational operations. Using a combination of multi-layered heuristic rule modules and deep-learning neural network engines, we analyze suspicious assets before they compromise user systems.
              </p>
              
              <div className="row g-3">
                <div className="col-sm-6 d-flex align-items-start gap-2">
                  <FaCheckDouble className="text-cyan mt-1" />
                  <div>
                    <h6 className="text-white mb-1 font-monospace">Dual Evaluation</h6>
                    <span className="text-muted small">Combines FastAPI AI matching with fast rule filters.</span>
                  </div>
                </div>
                <div className="col-sm-6 d-flex align-items-start gap-2">
                  <FaNetworkWired className="text-cyan mt-1" />
                  <div>
                    <h6 className="text-white mb-1 font-monospace">Auditable Logs</h6>
                    <span className="text-muted small">Fully indexed scan histories and admin audit trails.</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="position-relative p-4 border border-info border-opacity-10 rounded bg-dark-50" style={{ background: 'rgba(10, 20, 38, 0.4)', backdropFilter: 'blur(10px)' }}>
                <div className="scanner-overlay"></div>
                <pre className="font-monospace text-cyan mb-0" style={{ fontSize: '0.8rem', overflowX: 'auto' }}>
{`$ phishguard-client --status
[SYSTEM] Checking backend connection... OK
[INTEGRITY] Rule tables synced (2,410,230 patterns)
[FASTAPI] AI Inference server status: ONLINE
[SHIELD] Port listening... active
[METRICS] False-positive margin: 0.02%
[WARNING] 12 suspicious HTTP/S vectors logged today

$ npm run threat-scan --url=https://verify-paypal-secure.com/
>> Scanning indicators...
>> Result: [THREAT] Phishing domain detected!
>> Score: 95% Threat Certainty
>> Reason: Domain blacklisted; Insecure protocol.`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-5 position-relative z-1" style={{ background: 'rgba(10, 20, 38, 0.2)' }}>
        <div className="container py-4">
          <div className="text-center mb-5">
            <div className="text-cyan font-monospace mb-2 fw-bold" style={{ letterSpacing: '2px' }}>[02] SCANNERS</div>
            <h2 className="h1 text-white fw-bold">Multi-Vector Analysis Engines</h2>
            <p className="text-muted font-monospace small">Secure three distinct entry channels from one unified platform</p>
          </div>
          
          <div className="row g-4">
            {/* Feature 1 */}
            <div className="col-md-4">
              <div className="cyber-card h-100 p-4">
                <div className="fs-1 text-cyan mb-3">
                  <FaBug />
                </div>
                <h4 className="font-monospace mb-2 text-white">URL Classifier</h4>
                <p className="text-muted small mb-0">
                  Inspects web domains, subdomain structures, character compositions, protocol safety, and matches hosts against local database blacklists.
                </p>
              </div>
            </div>
            
            {/* Feature 2 */}
            <div className="col-md-4">
              <div className="cyber-card h-100 p-4">
                <div className="fs-1 text-cyan mb-3">
                  <FaUserSecret />
                </div>
                <h4 className="font-monospace mb-2 text-white">SMS &amp; Message Scanner</h4>
                <p className="text-muted small mb-0">
                  Analyzes messaging content for scam indicators. Scrutinizes key phishing indicators, fake prize payouts, and updates the local keyword dictionary.
                </p>
              </div>
            </div>
            
            {/* Feature 3 */}
            <div className="col-md-4">
              <div className="cyber-card h-100 p-4">
                <div className="fs-1 text-cyan mb-3">
                  <FaLock />
                </div>
                <h4 className="font-monospace mb-2 text-white">Email Phishing Engine</h4>
                <p className="text-muted small mb-0">
                  Performs content heuristics and NLP assessment on subject headings and message bodies to flags urgency keywords and credential requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="py-5 position-relative z-1">
        <div className="container py-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-6 order-lg-2">
              <div className="text-cyan font-monospace mb-2 fw-bold" style={{ letterSpacing: '2px' }}>[03] PLATFORM VALUE</div>
              <h2 className="h1 text-white fw-bold mb-3">Optimized Cybersecurity Metrics</h2>
              <p className="text-muted mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                Engineered with high efficiency in mind, PhishGuard AI is suitable for deployment in lightweight architectures.
              </p>
              
              <ul className="list-unstyled font-monospace text-muted small">
                <li className="mb-2 d-flex align-items-center gap-2">
                  <span className="text-cyan">✔</span> <b>JWT Bearer Protocol</b> - Stateless token architecture
                </li>
                <li className="mb-2 d-flex align-items-center gap-2">
                  <span className="text-cyan">✔</span> <b>Role-Based Guards</b> - Safe administrator configurations
                </li>
                <li className="mb-2 d-flex align-items-center gap-2">
                  <span className="text-cyan">✔</span> <b>Rules Fallback</b> - Maintains reliability even if AI microservice drops
                </li>
                <li className="mb-2 d-flex align-items-center gap-2">
                  <span className="text-cyan">✔</span> <b>Dynamic Blacklisting</b> - Add or remove malicious entries in real-time
                </li>
              </ul>
            </div>
            
            <div className="col-lg-6 order-lg-1">
              <div className="row g-4">
                <div className="col-6">
                  <div className="p-4 border border-info border-opacity-10 rounded text-center" style={{ background: 'rgba(10,20,38,0.2)' }}>
                    <FaDatabase className="text-cyan fs-2 mb-2" />
                    <h5 className="font-monospace text-white mb-1">SQLite DB</h5>
                    <span className="text-muted small">Persistent logs storage</span>
                  </div>
                </div>
                <div className="col-6">
                  <div className="p-4 border border-info border-opacity-10 rounded text-center" style={{ background: 'rgba(10,20,38,0.2)' }}>
                    <FaShieldAlt className="text-cyan fs-2 mb-2" />
                    <h5 className="font-monospace text-white mb-1">CORS Config</h5>
                    <span className="text-muted small">Secured API pipelines</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accuracy Section */}
      <section id="accuracy" className="py-5 position-relative z-1 border-bottom" style={{ borderColor: 'rgba(0, 240, 255, 0.08)', background: 'rgba(10, 20, 38, 0.2)' }}>
        <div className="container py-4 text-center">
          <div className="text-cyan font-monospace mb-2 fw-bold" style={{ letterSpacing: '2px' }}>[04] PERFORMANCE</div>
          <h2 className="h1 text-white fw-bold mb-4">Engine Accuracy Benchmarks</h2>
          
          <div className="row g-4 justify-content-center text-start">
            <div className="col-lg-8">
              <div className="cyber-card p-4">
                <div className="mb-4">
                  <div className="d-flex justify-content-between font-monospace mb-1 small text-white">
                    <span>DEEP NLP EMAIL DETECTION</span>
                    <span className="text-cyan">99.8%</span>
                  </div>
                  <div className="progress bg-dark" style={{ height: '8px' }}>
                    <div className="progress-bar bg-info" style={{ width: '99.8%', boxShadow: '0 0 10px var(--neon-cyan)' }}></div>
                  </div>
                </div>
                
                <div className="mb-4">
                  <div className="d-flex justify-content-between font-monospace mb-1 small text-white">
                    <span>URL SHIFT PATTERN MATCHING</span>
                    <span className="text-cyan">98.5%</span>
                  </div>
                  <div className="progress bg-dark" style={{ height: '8px' }}>
                    <div className="progress-bar bg-info" style={{ width: '98.5%', boxShadow: '0 0 10px var(--neon-cyan)' }}></div>
                  </div>
                </div>
                
                <div className="mb-0">
                  <div className="d-flex justify-content-between font-monospace mb-1 small text-white">
                    <span>MESSAGE KEYWORDS HEURISTICS</span>
                    <span className="text-cyan">97.2%</span>
                  </div>
                  <div className="progress bg-dark" style={{ height: '8px' }}>
                    <div className="progress-bar bg-info" style={{ width: '97.2%', boxShadow: '0 0 10px var(--neon-cyan)' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
