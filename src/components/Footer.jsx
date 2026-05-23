/*
  ===================================================
  Footer.jsx — Simple Footer Component
  ===================================================
  PURPOSE:
  Displays a simple footer at the bottom of every page
  with project credits.

  REACT CONCEPTS USED:
  1. Functional Component
  2. JSX
  ===================================================
*/

import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p>© 2026 Student Productivity Portal — Built with React ⚛️</p>
      </div>
    </footer>
  );
}

export default Footer;
