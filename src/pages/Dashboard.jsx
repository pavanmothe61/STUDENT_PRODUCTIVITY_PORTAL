/*
  ===================================================
  Dashboard.jsx — Main Dashboard Page (Protected)
  ===================================================
  PURPOSE:
  The user's main hub after logging in. Shows:
  - Welcome message
  - Statistics cards (total, completed, pending tasks + study hours)
  - A Pomodoro study timer

  REACT CONCEPTS USED:
  1. useState — timer state, study hours
  2. useEffect — multiple: read tasks from localStorage,
     run the timer interval
  3. Multiple useEffects — each handles one responsibility
  4. Intervals (setInterval) — for the countdown timer
  5. Cleanup Function — clearInterval when component
     unmounts or timer stops
  6. Props Drilling — passing data down to StatCard
  7. Context API — useAuth for user info
  8. localStorage — reading tasks, saving study hours
  9. JSON methods — JSON.parse to read task data
  ===================================================
*/

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import './Dashboard.css';

function Dashboard() {
  // Get user info from AuthContext
  const { user } = useAuth();

  // ---- Task Statistics State ----
  const [taskStats, setTaskStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
  });

  // ---- Study Hours State ----
  const [studyHours, setStudyHours] = useState(0);

  // ---- Pomodoro Timer State ----
  // 25 minutes = 25 * 60 = 1500 seconds
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  /*
    FIRST useEffect: Load task stats from localStorage
    ---------------------------------------------------
    Reads the 'tasks' key from localStorage and calculates
    totals. Runs once on mount.
  */
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      // JSON.parse converts the stored string back to an array
      const tasks = JSON.parse(savedTasks);
      setTaskStats({
        total: tasks.length,
        completed: tasks.filter(t => t.completed).length,
        pending: tasks.filter(t => !t.completed).length,
      });
    }
  }, []);

  /*
    SECOND useEffect: Load study hours from localStorage
    ----------------------------------------------------
    Demonstrates MULTIPLE useEffects — each responsible
    for one thing. This is a clean pattern.
  */
  useEffect(() => {
    const savedHours = localStorage.getItem('studyHours');
    if (savedHours) {
      setStudyHours(parseFloat(savedHours));
    }
  }, []);

  /*
    THIRD useEffect: Pomodoro Timer Logic
    ----------------------------------------
    Runs a countdown using setInterval.
    
    CONCEPT — setInterval:
    Calls a function repeatedly at a set interval (1000ms = 1 second).
    
    CONCEPT — Cleanup Function:
    The function returned from useEffect runs when:
      a) The component unmounts (removed from screen)
      b) Before the effect re-runs (when dependencies change)
    We use it to CLEAR the interval to prevent memory leaks.
    
    If we don't clean up, the interval keeps running even
    after the component is gone!
  */
  useEffect(() => {
    let intervalId = null;

    if (isRunning && timeLeft > 0) {
      // Start the countdown — subtract 1 second every 1000ms
      intervalId = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }

    // When timer reaches 0, stop and add study time
    if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      // Add 25 minutes (0.42 hours) of study time
      const newHours = parseFloat((studyHours + 0.42).toFixed(2));
      setStudyHours(newHours);
      localStorage.setItem('studyHours', newHours.toString());
      alert('🎉 Pomodoro complete! Great study session!');
    }

    // CLEANUP FUNCTION — clear interval when effect re-runs
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning, timeLeft]); // Re-run when isRunning or timeLeft changes

  /*
    formatTime
    ----------
    Converts seconds (e.g., 1500) to "25:00" display format.
    Math.floor gives the whole number, % gives remainder.
    .padStart(2, '0') adds a leading zero if needed (e.g., "05")
  */
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer control functions
  const startTimer = () => setIsRunning(true);
  const pauseTimer = () => setIsRunning(false);
  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(25 * 60);
  };

  return (
    <div className="dashboard page">
      <div className="container">
        {/* ===== WELCOME SECTION ===== */}
        <div className="welcome-section">
          <h1 className="page-title">
            Welcome back, {user?.name || 'Student'}! 👋
          </h1>
          <p className="welcome-subtitle">
            Here's your productivity overview for today.
          </p>
        </div>

        {/* ===== STATISTICS CARDS ===== */}
        {/*
          PROPS DRILLING demonstrated here:
          We pass data (icon, title, value, color) DOWN
          from Dashboard to each StatCard component.
          The StatCard just receives and displays it.
        */}
        <div className="stats-grid">
          <StatCard
            icon="📋"
            title="Total Tasks"
            value={taskStats.total}
            color="#6c63ff"
          />
          <StatCard
            icon="✅"
            title="Completed"
            value={taskStats.completed}
            color="#22c55e"
          />
          <StatCard
            icon="⏳"
            title="Pending"
            value={taskStats.pending}
            color="#f59e0b"
          />
          <StatCard
            icon="📖"
            title="Study Hours"
            value={studyHours}
            color="#3b82f6"
          />
        </div>

        {/* ===== POMODORO TIMER ===== */}
        <div className="timer-section">
          <h2 className="section-heading">⏱️ Pomodoro Study Timer</h2>
          <div className="timer-card">
            <div className="timer-display">{formatTime(timeLeft)}</div>
            <div className="timer-controls">
              {/* Conditional button: Start or Pause based on state */}
              {!isRunning ? (
                <button className="btn-primary" onClick={startTimer}>
                  ▶ Start
                </button>
              ) : (
                <button className="btn-primary btn-pause" onClick={pauseTimer}>
                  ⏸ Pause
                </button>
              )}
              <button className="btn-danger btn-reset" onClick={resetTimer}>
                ↺ Reset
              </button>
            </div>
            <p className="timer-hint">
              25-minute focused study session. Timer adds study hours when complete.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
