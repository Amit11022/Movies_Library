import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

// Component to protect private routes
const PrivateRoute = ({ children }) => {

  // Get login status from Redux store
  const { isAuthenticated } = useSelector((state) => state.auth);

  // Redirect to login page if user is not logged in
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Show protected component if user is authenticated
  return children;
};

export default PrivateRoute;