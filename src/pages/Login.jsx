/*
  ===================================================
  Login.jsx — Fake Login Page
  ===================================================
  PURPOSE:
  A login form with fake validation. Checks credentials
  against hardcoded values in AuthContext.
  Redirects to the Dashboard on successful login.

  REACT CONCEPTS USED:
  1. useState — for form inputs and error message
  2. Controlled Inputs — input values tied to state
  3. Forms and Event Handling — onSubmit, onChange
  4. Context API — useAuth for login function
  5. React Router — useNavigate for redirect
  6. Conditional Rendering — showing error message
  ===================================================
*/

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

function Login() {
  // ---- State for form inputs ----
  // These are "controlled inputs": their value is always
  // synced with React state (not managed by the DOM)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Get the login function from AuthContext
  const { login, isLoggedIn } = useAuth();

  // For programmatic navigation
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  if (isLoggedIn) {
    navigate('/dashboard');
  }

  /*
    handleSubmit
    ------------
    Called when the form is submitted.
    
    CONCEPT: e.preventDefault()
    Without this, the browser would RELOAD the page
    on form submit (default HTML behavior). We prevent
    that because React manages the UI, not the browser.
  */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    // Basic validation
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    // Try to log in using AuthContext
    const result = login(username, password);

    if (result.success) {
      // Redirect to dashboard on success
      navigate('/dashboard');
    } else {
      // Show error message
      setErrorMsg(result.message);
    }
  };

  return (
    <div className="login-page page">
      <div className="login-card">
        <div className="login-header">
          <span className="login-icon">🔐</span>
          <h1>Welcome Back</h1>
          <p>Sign in to access your productivity portal</p>
        </div>

        {/*
          CONDITIONAL RENDERING:
          Only show error message if errorMsg is not empty.
          The && operator is a shortcut for: if (errorMsg) { show this }
        */}
        {errorMsg && <div className="login-error">{errorMsg}</div>}

        {/*
          FORM with CONTROLLED INPUTS
          ----------------------------
          Each input's value is controlled by useState.
          onChange updates the state on every keystroke.
          onSubmit calls handleSubmit when Enter is pressed
          or the button is clicked.
        */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary login-btn">
            Sign In
          </button>
        </form>

        {/* Hint box for demo credentials */}
        <div className="login-hint">
          <p><strong>Demo Credentials:</strong></p>
          <p>Username: <code>student</code> | Password: <code>1234</code></p>
        </div>

        <div className="login-footer">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
