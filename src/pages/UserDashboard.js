import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import TermsAndConditions from "./TermsAndConditions";
import AboutUs from "./AboutUs";
import { useState } from "react";
import Logout from "../pages/LogOut";
import DeleteAccount from "./DeleteAccount";
import "../App.css";

export default function UserDashboard( {currenUser, setCurrentUser }){
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username || "User";
  const [showTerms, setShowTerms] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [showLogout, setShowLogout] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  // 🟠 Navigate to Browse Vehicles
  const goToBrowse = () => {
    navigate("/browse");
  };
  // 🚪 Logout Function
const handleLogout = () => {
  navigate("/logout"); // or "/signup" if you prefer
};

  return (
    <div className="user-dashboard-container">
      {/* 🔹 Header */}
      <div className="user-dashboard-header">
        <div className="user-dashboard-left">
          <h2 className="whatsup-title">What’s Up {username}</h2>
          <p className="welcome-title">Welcome to your Dashboard</p>
        </div>
        <button className="back-btn" onClick={() => navigate("/choose-plan")}>
          ← Back
        </button>
      </div>
      {showTerms && <TermsAndConditions onClose={() => setShowTerms(false)} />}
      {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
      {showLogout && <Logout onClose={() => setShowLogout(false)} />}
      {showDelete && <DeleteAccount onClose={() => setShowDelete(false)} />}

      {/* 🔸 Main Buttons */}
      <div className="user-dashboard-buttons">
        {/* ✅ Connected Browse Vehicle button */}
        <button className="orange-btn" onClick={goToBrowse}>
          Browse Vehicle
        </button>

        <button className="orange-btn" onClick={() => navigate("/savedvehicles")}>
  Saved Vehicles
</button>

<button className="switch-plan-btn" onClick={() => navigate("/switch-plan")}>
  Switch Plan
</button>

<button className="teal-btn" onClick={() => setShowTerms(true)}>
  Terms & Conditions
</button>

<button className="teal-btn" onClick={() => setShowAbout(true)}>
  About Us
</button>

<button className="teal-btn" onClick={() => setShowLogout(true)}>
  Logout
</button>

<button className="delete-btn" onClick={() => setShowDelete(true)}>
  Delete Account
</button>

      </div>
    </div>
  );
}