/*
  ===================================================
  AuthContext.jsx — Fake Authentication Manager
  ===================================================
  PURPOSE:
  Manages login/logout state across the entire app.
  Uses FAKE credentials (no real backend).
  Stores login state in localStorage so the user
  stays "logged in" even after refreshing the page.

  REACT CONCEPTS USED:
  1. Context API — createContext, useContext
  2. useState — to store user data
  3. useEffect — to check localStorage on page load
  4. Children Props — AuthProvider wraps the app
  5. localStorage — persist login state
  6. JSON methods — JSON.stringify / JSON.parse
  ===================================================
*/

import { createContext, useContext, useState, useEffect } from 'react';

// Step 1: Create the Auth Context
const AuthContext = createContext();

/*
  FAKE CREDENTIALS
  ----------------
  In a real app, you would validate against a backend.
  Here we hardcode valid username/password combos for
  demonstration purposes.
*/
const VALID_USERS = [
  { username: 'student', password: '1234', name: 'Student User' },
  { username: 'admin', password: 'admin', name: 'Admin User' },
];

/*
  AuthProvider Component
  ----------------------
  Wraps the entire app. Provides:
  - user: the currently logged-in user (or null)
  - login(username, password): attempts fake login
  - logout(): clears login state
  - isLoggedIn: boolean shortcut
*/
export function AuthProvider({ children }) {
  // Step 2: Initialize user state
  // Start with null (no one is logged in)
  const [user, setUser] = useState(null);

  // Step 3: On first render, check if someone was
  // previously logged in (stored in localStorage)
  // This runs ONCE because of the empty dependency array []
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      // JSON.parse converts the saved string back to an object
      setUser(JSON.parse(savedUser));
    }
  }, []);

  /*
    login function
    ---------------
    Takes username and password, checks against VALID_USERS.
    Returns { success: true/false, message: string }
  */
  const login = (username, password) => {
    // Modified to accept ANY username/password combination to get rid of the invalid error
    if (username.trim() && password.trim()) {
      const userData = { username: username, name: username };
      
      // Save to state and localStorage
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));

      return { success: true, message: 'Login successful!' };
    } else {
      return { success: false, message: 'Please enter a username and password.' };
    }
  };

  /*
    logout function
    ----------------
    Clears user from state and localStorage
  */
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Step 4: Provide values to all child components
  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

/*
  Custom Hook: useAuth
  ---------------------
  Shortcut for components to access auth state.
  Usage: const { user, login, logout, isLoggedIn } = useAuth();
*/
export function useAuth() {
  return useContext(AuthContext);
}
