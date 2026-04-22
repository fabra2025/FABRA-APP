// src/components/Login.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";
import { useAuth } from "../Context/AuthContext";

export default function Login(){
  const {login}= useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

 const handleSubmit = (e) => {
  e.preventDefault();
  setError("");
  const success = login({ username, password });

  if (!success) {
    setError("⚠ Invalid username or password.");
    return;
  }

  navigate("/choose-plan"); // currentUser is already set
};
  const handleBack=()=>{
    navigate(-1);
  };
  return (
    <div className="login-page">
      {/* Back Button - small and top-right */}
      <button onClick={handleBack} className="back-btn">
        ⬅ Back
      </button>

      <div className="auth-container">
        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleSubmit} autoComplete="on">
          <input
            type="text"
            placeholder="Username or email"
            value={username}
            autoComplete="username"
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <div className="auth-error">{error}</div>}

          <div
            style={{
              display: "flex",
              gap: 8,
              marginTop: 15,
              justifyContent: "center",
            }}
          >
            <button type="submit" className="orange-btn">
              Login
            </button>

            <Link to="/signup">
              <button type="button" className="secondary-btn">
                Sign Up
              </button>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
  }