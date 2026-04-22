// src/components/Dashboard.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css"; // ✅ go one folder up since Dashboard is inside components

function Dashboard({ username }) {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">What's up today, {username}?</h1>

      {/* Primary buttons */}
      <div className="dashboard-buttons">
        <button className="primary-btn" onClick={() => navigate("/browse")}>
          Browse Vehicles
        </button>
        <button className="primary-btn" onClick={() => navigate("/book")}>
          Book a Vehicle
        </button>
        <button className="primary-btn" onClick={() => navigate("/post")}>
          Post for Rental
        </button>
        <button className="primary-btn" onClick={() => navigate("/buy")}>
          Buy a Vehicle
        </button>
        <button className="primary-btn" onClick={() => navigate("/sell")}>
          Sell a Vehicle
        </button>
      </div>

      {/* Secondary buttons */}
      <div className="dashboard-buttons secondary">
        <button className="secondary-btn" onClick={() => navigate("/settings")}>
          Settings
        </button>
        <button className="secondary-btn" onClick={() => navigate("/terms")}>
          Terms & Conditions
        </button>
        <button className="secondary-btn" onClick={() => navigate("/whatsnew")}>
          What's New
        </button>
        <button className="secondary-btn" onClick={() => navigate("/about")}>
          About Us
        </button>
      </div>
    </div>
  );
}

export default Dashboard;