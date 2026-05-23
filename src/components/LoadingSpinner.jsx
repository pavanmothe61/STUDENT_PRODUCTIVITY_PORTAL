/*
  ===================================================
  LoadingSpinner.jsx — Reusable Loading Indicator
  ===================================================
  PURPOSE:
  Shows a spinning animation while data is being
  loaded (e.g., waiting for API response).

  REACT CONCEPTS USED:
  1. Functional Component
  2. Props — optional "message" prop
  3. JSX
  ===================================================
*/

import './LoadingSpinner.css';

function LoadingSpinner({ message = 'Loading...' }) {
  return (
    <div className="spinner-container">
      {/* The spinning circle is pure CSS animation */}
      <div className="spinner"></div>
      <p className="spinner-message">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
