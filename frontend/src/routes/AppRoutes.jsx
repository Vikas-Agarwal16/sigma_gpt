import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../auth/Login.jsx";



import PublicRoute from "../components/PublicRoute.jsx";

import App from "../App.jsx";
import Signup from "../auth/Signup.jsx";

export default function AppRoutes() {
  return (
    <Routes>


       {/* MAIN SIGMAGPT CHAT */}
      <Route
        path="/"
        element={<App />}
      />

    <Route
  path="/signup"
  element={
    <PublicRoute>
      <Signup />
    </PublicRoute>
  }
/>

<Route
  path="/login"
  element={
    <PublicRoute>
      <Login />
    </PublicRoute>
  }
/>

    </Routes>
  );
}