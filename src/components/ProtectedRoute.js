import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, roles }) {
  const token = localStorage.getItem('token');
  const userRole = localStorage.getItem('role');

  if (!token || (roles && !roles.includes(userRole))) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
