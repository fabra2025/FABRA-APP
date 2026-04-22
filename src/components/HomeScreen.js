// src/components/HomeScreen.js
import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function HomeScreen({vehicles, currentUser, setCurrentUser, }) {
  const navigate= useNavigate ();

  return (
    <div className="app-container">
      {/* Logo */}
      <img src="/fabralogo.jpg" alt="Fabra Logo" className="logo" />

      {/* Welcome Text */}
      <h1 className="welcome-text">
        Welcome to{" "}
        <span className="fabra-glow">Fabra</span>
      </h1>

      {/* Tagline */}
      <p className="tagline">
        Peer-to-Peer Vehicle Rental and Buy & Sell Platform Anytime, Anywhere!
      </p>

      {/* Buttons */}
      <div className="button-container">
        <button
          className="surf-btn"
          onClick={() => navigate("/browse")}
        >
          Surf Vehicles
        </button>

        <button
          className="orange-grey-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button
          className="orange-grey-btn"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </button>
      </div>

      {/* Vehicle Image */}
      <img
        src="/fabra_vehicle.jpg"
        alt="Fabra Vehicle"
        className="vehicle-image"
      />
    </div>
  );
}