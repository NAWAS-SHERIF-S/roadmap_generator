import React from 'react';

const LoadingSpinner = ({ message }) => {
  return (
    <div className="spinner-overlay">
      <div className="spinner"></div>
      <div className="spinner-text">{message || 'Processing Request...'}</div>
    </div>
  );
};

export default LoadingSpinner;
