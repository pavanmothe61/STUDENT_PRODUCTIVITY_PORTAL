/*
  ===================================================
  Home.jsx — Landing / Home Page
  ===================================================
  PURPOSE:
  The first page visitors see. Shows:
  - A hero section with welcome message
  - Feature highlights
  - A motivational quote fetched from an API

  REACT CONCEPTS USED:
  1. Functional Component
  2. useState — for quote, loading, error states
  3. useEffect — to fetch quote when page loads
  4. API call — fetch() to get data from external URL
  5. Conditional Rendering — loading/error/data states
  6. Event Handling — button to fetch new quote
  7. JSX
  ===================================================
*/

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import './Home.css';

function Home() {
  // Get login status to show different CTA button
  const { isLoggedIn } = useAuth();

  // ---- State for the Motivational Quote ----
  // We track three things: the quote data, loading status, and errors
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /*
    fetchQuote function
    --------------------
    Fetches a random quote from a free public API.
    
    CONCEPT: async/await with fetch()
    - fetch() sends an HTTP request to the URL
    - .json() parses the response into a JS object
    - try/catch handles any errors (network issues, etc.)
  */
  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data = await response.json();
      setQuote(data);
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
    } finally {
      // "finally" runs whether fetch succeeded or failed
      setLoading(false);
    }
  };

  /*
    useEffect — Fetch quote on page load
    --------------------------------------
    Empty dependency array [] means this runs ONCE
    when the component first mounts (appears on screen).
  */
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="home page">
      <div className="container">
        {/* ===== HERO SECTION ===== */}
        <section className="hero">
          <div className="hero-content">
            <h1 className="hero-title">
              Your Study Companion,{' '}
              <span className="hero-highlight">All in One Place</span>
            </h1>
            <p className="hero-subtitle">
              Manage tasks, take notes, track study time, and stay motivated — 
              everything a student needs to be productive.
            </p>

            {/* Show different button based on login state */}
            {isLoggedIn ? (
              <Link to="/dashboard" className="btn-primary hero-btn">
                Go to Dashboard →
              </Link>
            ) : (
              <Link to="/login" className="btn-primary hero-btn">
                Get Started →
              </Link>
            )}
          </div>
          <div className="hero-emoji">🎓</div>
        </section>

        {/* ===== FEATURES SECTION ===== */}
        <section className="features">
          <h2 className="section-title">What You Can Do</h2>
          <div className="features-grid">
            {/* Each feature card */}
            <div className="feature-card">
              <span className="feature-icon">📋</span>
              <h3>Task Manager</h3>
              <p>Create, organize, and track your tasks with priorities.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">📝</span>
              <h3>Quick Notes</h3>
              <p>Jot down ideas and study notes instantly.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">⏱️</span>
              <h3>Pomodoro Timer</h3>
              <p>Study in focused intervals with built-in timer.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🌙</span>
              <h3>Dark Mode</h3>
              <p>Easy on your eyes during late-night study sessions.</p>
            </div>
          </div>
        </section>

        {/* ===== MOTIVATIONAL QUOTE SECTION ===== */}
        <section className="quote-section">
          <h2 className="section-title">Daily Motivation</h2>

          {/*
            CONDITIONAL RENDERING — 3 states:
            1. loading → show spinner
            2. error → show error message
            3. data → show the quote
          */}
          {loading ? (
            <LoadingSpinner message="Fetching inspiration..." />
          ) : error ? (
            <div className="quote-error">
              <p>{error}</p>
              <button className="btn-primary" onClick={fetchQuote}>
                Try Again
              </button>
            </div>
          ) : (
            <div className="quote-card">
              <p className="quote-text">"{quote.quote}"</p>
              <p className="quote-author">— {quote.author}</p>
              <button className="btn-primary quote-btn" onClick={fetchQuote}>
                New Quote ✨
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Home;
