/*
  ===================================================
  About.jsx — About / Credits Page
  ===================================================
  PURPOSE:
  Shows info about the project, tech stack, React
  concepts covered, and team member credits.

  REACT CONCEPTS USED:
  1. Functional Component
  2. JSX
  3. Lists and Keys — rendering team members with .map()
  ===================================================
*/

import './About.css';

function About() {
  // Team members data
  const teamMembers = [
    { id: 1, name: 'Member 1', role: 'Routing & Navigation' },
    { id: 2, name: 'Member 2', role: 'Auth & Protected Routes' },
    { id: 3, name: 'Member 3', role: 'Task Management System' },
    { id: 4, name: 'Member 4', role: 'Notes, API & Timer' },
    { id: 5, name: 'Member 5', role: 'Context API & Theme' },
  ];

  return (
    <div className="about-page page">
      <div className="container">
        <h1 className="page-title">About This Project</h1>

        {/* Project Info */}
        <div className="about-card">
          <h2>📚 Student Productivity Portal</h2>
          <p>
            A modern student productivity web app built with React JS.
            Demonstrates core React concepts including components, state
            management, routing, context API, and more.
          </p>
        </div>

        {/* Tech Stack */}
        <div className="about-card">
          <h2>⚙️ Tech Stack</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <span className="tech-icon">⚛️</span>
              <div><strong>React JS</strong><p>UI Library</p></div>
            </div>
            <div className="tech-item">
              <span className="tech-icon">⚡</span>
              <div><strong>Vite</strong><p>Build Tool</p></div>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🔀</span>
              <div><strong>React Router</strong><p>Routing</p></div>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🎨</span>
              <div><strong>CSS3</strong><p>Custom Styling</p></div>
            </div>
            <div className="tech-item">
              <span className="tech-icon">💾</span>
              <div><strong>localStorage</strong><p>Data Persistence</p></div>
            </div>
            <div className="tech-item">
              <span className="tech-icon">🌐</span>
              <div><strong>REST API</strong><p>Quotes Fetch</p></div>
            </div>
          </div>
        </div>

        {/* React Concepts */}
        <div className="about-card">
          <h2>📖 React Concepts Covered</h2>
          <div className="concepts-list">
            <span className="concept-tag">JSX</span>
            <span className="concept-tag">Functional Components</span>
            <span className="concept-tag">Props</span>
            <span className="concept-tag">Props Drilling</span>
            <span className="concept-tag">useState</span>
            <span className="concept-tag">useEffect</span>
            <span className="concept-tag">Lists & Keys</span>
            <span className="concept-tag">Conditional Rendering</span>
            <span className="concept-tag">Controlled Inputs</span>
            <span className="concept-tag">Event Handling</span>
            <span className="concept-tag">Immutable Updates</span>
            <span className="concept-tag">React Router</span>
            <span className="concept-tag">Context API</span>
            <span className="concept-tag">localStorage</span>
            <span className="concept-tag">API Calls (fetch)</span>
            <span className="concept-tag">Loading States</span>
            <span className="concept-tag">Protected Routes</span>
            <span className="concept-tag">Children Props</span>
            <span className="concept-tag">setInterval</span>
            <span className="concept-tag">Cleanup Functions</span>
            <span className="concept-tag">JSON Methods</span>
          </div>
        </div>

        {/* Team Members */}
        <div className="about-card">
          <h2>👥 Team Members</h2>
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="team-avatar">
                  {member.name.charAt(0)}
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
