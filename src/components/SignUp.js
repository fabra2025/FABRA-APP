// src/components/SignUp.js
import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../App.css";

export default function SignUp({ users = [], setUsers, setCurrentUser }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ Load users from localStorage when page opens
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (storedUsers.length > 0) {
      setUsers(storedUsers);
    }
  }, [setUsers]);
const handleSubmit = (e) => {
  e.preventDefault();
  setError("");

  if (password !== confirmPassword) {
    setError("❌ Passwords do not match.");
    return;
  }

  // ✅ Load users from localStorage (not just from state)
  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];

  // ✅ Check for duplicates (by username or email)
  if (storedUsers.find((u) => u.username === username || u.email === email)) {
    setError("⚠ Username or email already exists. Try another.");
    return;
  }

  const newUser = { username, email, phone, password };

  // ✅ Save to localStorage and state
  const updatedUsers = [...storedUsers, newUser];
  localStorage.setItem("users", JSON.stringify(updatedUsers));
  setUsers(updatedUsers);

  // ✅ Save logged-in user (same format as Login.js)
  localStorage.setItem("currentUser", JSON.stringify(username));
  setCurrentUser(username);

  // ✅ Show success message before redirecting
  alert("🎉 Account created successfully! Redirecting to your plan page...");
  navigate("/choose-plan", { state: { username } });
};
  return (
    <div className="signup-page">
      <button
        onClick={() => navigate(-1)}
        className="back-btn top-right"
        aria-label="Go back"
        type="button"
      >
        ← Back
      </button>

      <div className="auth-container signup-card" role="region" aria-label="Sign up form">
        <h2 className="auth-title signup-title">Sign Up</h2>

        <form onSubmit={handleSubmit} autoComplete="on" className="auth-form">
          <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="tel" placeholder="Phone number" value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

          {error && <div className="auth-error">{error}</div>}

          <div className="auth-actions">
            <Link to="/login" className="login-link">
              <button type="button" className="btn btn-login-short">Login</button>
            </Link>
            <button type="submit" className="btn btn-signup-long">Sign Up</button>
          </div>
        </form>
      </div>
    </div>
  );
}