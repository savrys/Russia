import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function ProtectedRoute({ children, isLoggedIn }) {
  const { isLoggedIn: authIsLoggedIn } = useAuth();
  
  if (!authIsLoggedIn && !isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;