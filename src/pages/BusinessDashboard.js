import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import TermsAndConditions from "./TermsAndConditions";
import AboutUs from "./AboutUs";
import Logout from "./LogOut";
import DeleteAccount from "./DeleteAccount";
import { useAuth } from "../Context/AuthContext";
import "../App.css";

export default function BusinessDashboard({ users = [], setUsers, setCurrentUser }) {
  const {currentUser}=useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showTerms, setShowTerms] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const username = location.state?.username || "User";
  const [showLogout, setShowLogout] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  const [postedVehicles, setPostedVehicles] = useState([]);

  const handleBack = () => navigate(-1);
  const handleSwitchPlan = () => navigate("/choose-plan", { state: { username } });
  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account?")) {
      const updatedUsers = users.filter((u) => u.username !== username);
      setUsers(updatedUsers);
      setCurrentUser(null);
      navigate("/signup");
    }
  };
  const handleLogout = () => {
  setCurrentUser(null);
  navigate("/login"); // or "/signup" depending on your app
};
  // 🟠 Browse Vehicles
const handleBrowse = () => {
  navigate("/browse");
};
const goToBusinessRent = () => {
  navigate("/business-rent-vehicle" , {state: {username}});  // This must match YOUR route name
};

  // NEW: navigate to browse, pass username in state
  const goToBrowse = () => navigate("/browse", { state: { username } });

  return (
    <div className="business-dashboard">
      {/* 🔙 Back Button */}
      <button onClick={handleBack} className="dashboard-back-btn">
        ← Back
      </button>

      {/* 🟠 Top Left Info */}
      <div className="dashboard-top-left">
        <div className="dashboard-username glow-teal">What's Up, {username}👋🏼 </div>
        <div className="dashboard-package glow-orange"> 👑Business Package</div>
      </div>

      {/* 🟧 Primary Buttons */}
      <div className="dashboard-buttons">
        <button className="btn-primary" onClick={goToBrowse}>Browse Vehicles</button>
       <button
  className="btn-primary"
  onClick={() => navigate("/business-rent-vehicle")}
>
  Rent Vehicles
</button>
       <button
  className="btn-primary" // keep the same class so it stays orange
  onClick={() => navigate("/business-sell-vehicle")}
>
  Sell Vehicle
</button>
      
      <button className="btn-primary" onClick={() => navigate("/my-posted-business", { state: { username } })}>
  My Posted Vehicles
</button>

<button
  className="btn-primary"
  onClick={() => navigate("/business-saved-vehicles")}
>
  Saved Vehicles
</button>
</div>

      {showTerms && <TermsAndConditions onClose={() => setShowTerms(false)} />}
      {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
      {showLogout && <Logout onClose={() => setShowLogout(false)} />}
        {showDeleteAccount && (
  <DeleteAccount onClose={() => setShowDeleteAccount(false)} />
)}

      {/* 🟦 Secondary Buttons */}
      <div className="dashboard-buttons" style={{ marginTop: "40px" }}>

      <button className="btn-secondary" onClick={() => setShowTerms(true)}>
  Terms & Conditions
</button>
      
  <button className="btn-secondary" onClick={() => setShowAbout(true)}>About Us</button>

        <button className="btn-secondary" onClick={() => setShowLogout(true)}>
  Logout
</button>
        
        <button className="btn-secondary" onClick={() => setShowDeleteAccount(true)}>
  Delete Account
</button>

      </div>
    </div>
  );
}