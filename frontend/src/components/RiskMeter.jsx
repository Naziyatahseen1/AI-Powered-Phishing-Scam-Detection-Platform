import React from 'react';

const RiskMeter = ({ score }) => {
  const cleanScore = Math.max(0, Math.min(100, score));
  
  let color = 'var(--neon-green)';
  let statusText = 'SAFE';
  let glowClass = 'glow-text-green';
  
  if (cleanScore >= 75) {
    color = 'var(--neon-pink)';
    statusText = 'HIGH RISK THREAT';
    glowClass = 'glow-text-pink';
  } else if (cleanScore >= 45) {
    color = 'var(--neon-warning)';
    statusText = 'SUSPICIOUS';
    glowClass = 'text-warning';
  }

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (cleanScore / 100) * circumference;

  return (
    <div className="d-flex flex-column align-items-center justify-content-center p-3 text-center">
      <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: '180px', height: '180px' }}>
        {/* Background Ring */}
        <svg className="w-100 h-100" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="#0d1b32"
            strokeWidth="6"
          />
          {/* Colored Progress Ring */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{
              transition: 'stroke-dashoffset 1s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.8s ease',
              filter: `drop-shadow(0 0 6px ${color})`
            }}
          />
        </svg>
        {/* Center text */}
        <div className="position-absolute d-flex flex-column align-items-center justify-content-center">
          <span className="font-monospace text-muted small" style={{ letterSpacing: '1.5px', fontSize: '0.75rem' }}>RISK INDEX</span>
          <span className={`fs-1 fw-bold font-monospace mt-1 ${glowClass}`} style={{ color: color }}>
            {cleanScore}%
          </span>
        </div>
      </div>
      <div className="mt-3">
        <span className="badge px-3 py-2 fs-6 font-monospace" style={{
          backgroundColor: `${color}15`,
          borderColor: `${color}40`,
          border: '1px solid',
          color: color,
          textShadow: `0 0 10px ${color}50`
        }}>
          {statusText}
        </span>
      </div>
    </div>
  );
};

export default RiskMeter;
