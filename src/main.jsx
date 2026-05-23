/*
  ===================================================
  main.jsx — Application Entry Point
  ===================================================
  PURPOSE:
  This is the FIRST file that runs when the app starts.
  It renders the App component into the HTML page.

  REACT CONCEPTS:
  - createRoot — creates a React root DOM node
  - .render() — renders the App component into the root
  - StrictMode — helps catch common mistakes during development

  NOTE: The "root" div is defined in index.html.
  React takes control of this div and renders everything inside it.
  ===================================================
*/

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Find the "root" div in index.html and render our App inside it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
