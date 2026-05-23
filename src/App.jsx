/*
  ===================================================
  App.jsx — Root Application Component
  ===================================================
  PURPOSE:
  The main component that ties everything together.
  Sets up routing, context providers, and layout.

  REACT CONCEPTS USED:
  1. React Router — BrowserRouter, Routes, Route
  2. Context Providers — wrapping app in ThemeProvider + AuthProvider
  3. Protected Routes — wrapping certain routes in ProtectedRoute
  4. Component Composition — assembling Navbar, pages, Footer
  ===================================================
*/

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';

// Layout components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Page components
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Notes from './pages/Notes';
import About from './pages/About';

import './App.css';

function App() {
  return (
    /*
      PROVIDER WRAPPING ORDER:
      ThemeProvider → AuthProvider → BrowserRouter → App UI

      Providers must wrap the components that CONSUME them.
      Since Navbar uses BOTH theme and auth, both providers
      must be ABOVE BrowserRouter in the tree.
    */
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <div className="app">
            {/* Navbar appears on EVERY page */}
            <Navbar />

            {/* Main content area — different page per route */}
            <main className="main-content">
              {/*
                REACT ROUTER — Routes & Route:
                - <Routes> is the container for all routes
                - <Route> maps a URL path to a component
                - path="/" means the home page (root URL)
                - element={<Component />} is what to render

                PROTECTED ROUTES:
                Dashboard, Tasks, and Notes are wrapped in
                <ProtectedRoute>. If user is not logged in,
                they'll be redirected to /login.
              */}
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/about" element={<About />} />

                {/* Protected routes — require login */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/tasks"
                  element={
                    <ProtectedRoute>
                      <Tasks />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/notes"
                  element={
                    <ProtectedRoute>
                      <Notes />
                    </ProtectedRoute>
                  }
                />
              </Routes>
            </main>

            {/* Footer appears on EVERY page */}
            <Footer />
          </div>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
