import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { role, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // If not authorized for this specific portal, redirect to role's primary landing
    if (role === 'KITCHEN_STAFF') return <Navigate to="/kitchen/dashboard" replace />;
    if (role === 'DELIVERY_STAFF') return <Navigate to="/delivery" replace />;
    if (role === 'HOTEL_ADMIN' || role === 'MANAGER') return <Navigate to="/admin/dashboard" replace />;
    return <Navigate to="/guest/menu" replace />;
  }

  return <>{children}</>;
};
