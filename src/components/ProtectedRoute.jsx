/*
  ===================================================
  ProtectedRoute.jsx — Route Guard Component
  ===================================================
  PURPOSE:
  Wraps routes that should ONLY be accessible to
  logged-in users. If someone tries to visit a
  protected page without logging in, they get
  redirected to the login page.

  REACT CONCEPTS USED:
  1. Children Props — receives page content as children
  2. Conditional Rendering — shows children or redirects
  3. Context API — useAuth to check login status
  4. React Router — Navigate component for redirects

  HOW IT WORKS:
  In App.jsx we wrap protected pages like this:
    <Route path="/dashboard" element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    } />

  If the user IS logged in → render <Dashboard />
  If NOT logged in → redirect to /login
  ===================================================
*/

import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  // Get login status from AuthContext
  const { isLoggedIn } = useAuth();

  // CONDITIONAL RENDERING:
  // If logged in → show the children (the protected page)
  // If not → redirect to login page using Navigate component
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  // If we reach here, user is logged in — render children
  return children;
}

export default ProtectedRoute;
