import React, { useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import AuthContext from "../context/AuthContext.jsx";

export default function PublicRoute({ children }) {
 
  const { isLoggedIn } = useContext(AuthContext);

  // If user is already logged in,
  // don't allow login/signup pages
  if (isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  // Guest can access login/signup
  return children;
}