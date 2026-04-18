import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  // ✅ Store both values properly
  const [user, setUser] = useState(localStorage.getItem("userName"));
  const [userId, setUserId] = useState(localStorage.getItem("userId"));

  return (
    <Router>
      <Routes>

        <Route 
          path="/login" 
          element={<Login setUser={setUser} />} 
        />

        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={
            userId ? (   // ✅ check userId (auth)
              <Dashboard user={user} setUser={setUser} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        <Route path="/" element={<Navigate to="/login" />} />

      </Routes>
    </Router>
  );
}

export default App;