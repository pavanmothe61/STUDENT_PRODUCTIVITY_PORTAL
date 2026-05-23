/*
  ===================================================
  ThemeContext.jsx — Dark/Light Theme Manager
  ===================================================
  PURPOSE:
  Manages the app-wide theme (dark or light mode).
  Any component in the app can read the current theme
  or toggle it by consuming this context.

  REACT CONCEPTS USED:
  1. Context API — createContext, useContext
  2. useState — to store the current theme
  3. useEffect — to sync theme to localStorage and <body>
  4. Children Props — ThemeProvider wraps child components
  5. localStorage — persist theme across browser refreshes
  ===================================================
*/

import { createContext, useContext, useState, useEffect } from 'react';

// Step 1: Create a Context object
// This is like creating a "global container" that any
// component can access without passing props manually
const ThemeContext = createContext();

/*
  ThemeProvider Component
  -----------------------
  This wraps the entire app in App.jsx.
  It provides the theme value and toggle function
  to ALL child components.

  CONCEPT: "children" is a special React prop —
  it represents whatever JSX is placed BETWEEN
  the opening and closing tags of this component.

  Example usage:
    <ThemeProvider>
      <App />        ← this is "children"
    </ThemeProvider>
*/
export function ThemeProvider({ children }) {
  // Step 2: Initialize state from localStorage
  // If the user previously chose dark mode, we remember it
  // If no saved preference, default to 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // Step 3: useEffect runs whenever "theme" changes
  // It does TWO things:
  //   a) Sets data-theme attribute on <body> so CSS picks it up
  //   b) Saves the choice to localStorage for persistence
  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]); // ← dependency array: re-run only when theme changes

  // Step 4: Toggle function — flips between 'light' and 'dark'
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Step 5: Provide the context value to all children
  // Any component that calls useTheme() will get { theme, toggleTheme }
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/*
  Custom Hook: useTheme
  ----------------------
  A shortcut so components don't have to import
  ThemeContext + useContext every time.

  Instead of:  const value = useContext(ThemeContext)
  They write:  const { theme, toggleTheme } = useTheme()
*/
export function useTheme() {
  return useContext(ThemeContext);
}
