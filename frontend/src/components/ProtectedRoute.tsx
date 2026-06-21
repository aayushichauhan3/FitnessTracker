import React from 'react';
import { Navigate } from 'react-router-dom';
import { keycloak } from '../keycloak';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return keycloak.authenticated ? <>{children}</> : <Navigate to="/login" />;
};

export default ProtectedRoute;