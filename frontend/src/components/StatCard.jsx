import React from 'react';

const StatCard = ({ title, value, icon: Icon, color = 'cyan', description }) => {
  const glowStyles = {
    cyan: { border: 'rgba(0, 240, 255, 0.15)', text: 'var(--neon-cyan)', shadow: 'rgba(0, 240, 255, 0.05)' },
    green: { border: 'rgba(57, 255, 20, 0.15)', text: 'var(--neon-green)', shadow: 'rgba(57, 255, 20, 0.05)' },
    pink: { border: 'rgba(255, 0, 85, 0.15)', text: 'var(--neon-pink)', shadow: 'rgba(255, 0, 85, 0.05)' },
    warning: { border: 'rgba(255, 183, 3, 0.15)', text: 'var(--neon-warning)', shadow: 'rgba(255, 183, 3, 0.05)' },
    purple: { border: 'rgba(123, 44, 191, 0.15)', text: 'var(--neon-purple)', shadow: 'rgba(123, 44, 191, 0.05)' }
  };

  const styleSet = glowStyles[color] || glowStyles.cyan;

  return (
    <div className="cyber-card" style={{
      borderColor: styleSet.border,
      boxShadow: `0 8px 32px 0 rgba(0, 0, 0, 0.3), 0 0 10px ${styleSet.shadow}`
    }}>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <p className="text-uppercase text-muted font-monospace small mb-1" style={{ letterSpacing: '1px', fontSize: '0.75rem' }}>
            {title}
          </p>
          <h3 className="mb-0 fw-bold font-monospace" style={{ color: styleSet.text, textShadow: `0 0 10px ${styleSet.text}30` }}>
            {value}
          </h3>
        </div>
        <div className="fs-1 text-secondary opacity-75 d-flex align-items-center justify-content-center p-2 rounded" style={{
          background: `rgba(255,255,255,0.02)`
        }}>
          {Icon && <Icon style={{ color: styleSet.text }} />}
        </div>
      </div>
      {description && (
        <div className="mt-2 pt-2 border-top border-secondary border-opacity-10 small text-muted font-monospace" style={{ fontSize: '0.75rem' }}>
          {description}
        </div>
      )}
    </div>
  );
};

export default StatCard;
