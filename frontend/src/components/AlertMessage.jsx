import React from 'react';
import { FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from 'react-icons/fa';

const AlertMessage = ({ type = 'info', message, onClose }) => {
  if (!message) return null;

  const themes = {
    success: { bg: 'rgba(57, 255, 20, 0.1)', border: 'var(--neon-green)', text: 'var(--neon-green)', icon: FaCheckCircle },
    danger: { bg: 'rgba(255, 0, 85, 0.1)', border: 'var(--neon-pink)', text: 'var(--neon-pink)', icon: FaExclamationTriangle },
    warning: { bg: 'rgba(255, 183, 3, 0.1)', border: 'var(--neon-warning)', text: 'var(--neon-warning)', icon: FaExclamationTriangle },
    info: { bg: 'rgba(0, 240, 255, 0.1)', border: 'var(--neon-cyan)', text: 'var(--neon-cyan)', icon: FaInfoCircle }
  };

  const current = themes[type] || themes.info;
  const Icon = current.icon;

  return (
    <div className="d-flex align-items-center justify-content-between p-3 mb-3 border rounded font-monospace" style={{
      backgroundColor: current.bg,
      borderColor: current.border,
      color: current.text,
      boxShadow: `0 0 10px ${current.border}20`,
      transition: 'var(--transition)'
    }}>
      <div className="d-flex align-items-center gap-2">
        <Icon />
        <span>{message}</span>
      </div>
      {onClose && (
        <button onClick={onClose} type="button" className="btn-close btn-close-white" aria-label="Close" style={{
          fontSize: '0.8rem',
          opacity: 0.8
        }}></button>
      )}
    </div>
  );
};

export default AlertMessage;
