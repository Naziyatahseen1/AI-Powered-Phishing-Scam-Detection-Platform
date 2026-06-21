import React from 'react';

const LoadingSpinner = ({ message = "Scanning system..." }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5">
      <div className="position-relative d-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
        {/* Outer glowing ring */}
        <div className="position-absolute w-100 h-100 border border-info border-3 rounded-circle" style={{
          animation: 'spin 2s linear infinite',
          opacity: 0.3,
          boxShadow: '0 0 15px rgba(0, 240, 255, 0.4)'
        }}></div>
        {/* Middle pulsing ring */}
        <div className="position-absolute w-75 h-75 border border-cyan border-2 rounded-circle" style={{
          animation: 'pulse 1.5s ease-in-out infinite',
          opacity: 0.6
        }}></div>
        {/* Inner core */}
        <div className="position-absolute w-25 h-25 bg-cyan rounded-circle shadow-lg" style={{
          boxShadow: '0 0 20px #00f0ff'
        }}></div>
      </div>
      <p className="mt-4 text-cyan font-monospace glow-text animate-pulse" style={{ fontSize: '0.9rem', letterSpacing: '2px' }}>
        {message}
      </p>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0% { transform: scale(0.8); opacity: 0.2; }
          50% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(0.8); opacity: 0.2; }
        }
        .animate-pulse {
          animation: text-pulse 1.5s infinite;
        }
        @keyframes text-pulse {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
