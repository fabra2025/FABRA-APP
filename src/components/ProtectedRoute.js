// src/components/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();

  if (!currentUser) {
    // User not logged in → redirect to login
    return <Navigate to="/login" replace />;
  }

  // User logged in → allow access
  return children;
}
