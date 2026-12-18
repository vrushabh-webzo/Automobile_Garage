// src/routes/ProtectedRoute.jsx
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router';

export function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, token } = useSelector((s) => s.auth);

  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
