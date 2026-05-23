/*
  ===================================================
  StatCard.jsx — Reusable Statistics Card
  ===================================================
  PURPOSE:
  Displays a single stat on the Dashboard
  (e.g., "Total Tasks: 12").

  REACT CONCEPTS USED:
  1. Functional Component
  2. Props — receives icon, title, value, color
  3. JSX

  This component demonstrates PROPS clearly:
  The parent (Dashboard) passes data DOWN to StatCard,
  and StatCard just displays it. This is the most
  basic and common React pattern.
  ===================================================
*/

import './StatCard.css';

function StatCard({ icon, title, value, color }) {
  return (
    <div className="stat-card">
      {/* Icon with dynamic background color */}
      <div
        className="stat-icon"
        style={{ backgroundColor: color + '20', color: color }}
      >
        {icon}
      </div>
      <div className="stat-info">
        <p className="stat-title">{title}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
}

export default StatCard;
