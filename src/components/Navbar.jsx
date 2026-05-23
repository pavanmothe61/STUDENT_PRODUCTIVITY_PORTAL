/*
  ===================================================
  Navbar.jsx — Top Navigation Bar
  ===================================================
  PURPOSE:
  Shows the navigation links at the top of every page.
  Changes links based on whether the user is logged in.
  Includes a dark/light mode toggle button.

  REACT CONCEPTS USED:
  1. Functional Component
  2. JSX — writing HTML-like code in JavaScript
  3. Conditional Rendering — showing different links
     based on login state (using && and ternary)
  4. useAuth / useTheme — consuming Context API
  5. Event Handling — onClick for logout and theme toggle
  6. React Router — NavLink for navigation with
     active link styling
  ===================================================
*/

import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

function Navbar() {
  // Consume the auth and theme contexts
  const { isLoggedIn, user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // useNavigate lets us redirect programmatically
  const navigate = useNavigate();

  // Handle logout: clear auth state, then redirect to home
  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* ---- Logo / Brand ---- */}
        <NavLink to="/" className="navbar-logo">
          📚 StudyPortal
        </NavLink>

        {/* ---- Navigation Links ---- */}
        <div className="navbar-links">
          <NavLink to="/" className="nav-link">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>

          {/*
            CONDITIONAL RENDERING:
            If the user is logged in, show Dashboard/Tasks/Notes links.
            The && operator renders the right side ONLY when
            the left side is true.
          */}
          {isLoggedIn && (
            <>
              <NavLink to="/dashboard" className="nav-link">
                Dashboard
              </NavLink>
              <NavLink to="/tasks" className="nav-link">
                Tasks
              </NavLink>
              <NavLink to="/notes" className="nav-link">
                Notes
              </NavLink>
            </>
          )}
        </div>

        {/* ---- Right Side: Theme Toggle + Auth ---- */}
        <div className="navbar-actions">
          {/* Theme toggle button */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {/* CONDITIONAL RENDERING with ternary operator */}
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/*
            CONDITIONAL RENDERING:
            If logged in → show name + logout button
            If not logged in → show login link
          */}
          {isLoggedIn ? (
            <div className="navbar-user">
              <span className="user-name">Hi, {user.name}</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <NavLink to="/login" className="btn-login-link">
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
