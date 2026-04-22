import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import TermsAndConditions from "./TermsAndConditions";
import AboutUs from "./AboutUs";
import Logout from "./LogOut";
import DeleteAccount from "./DeleteAccount";
import "../App.css";
import { label } from "framer-motion/client";

export default function LocalDashboard({ currentUser, setCurrentUser, postedVehicles, setPostedVehicles,users, setUsers }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [showTerms, setShowTerms] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const username = location.state?.username || "User";
  const [showLogout, setShowLogout] = useState(false);
  const [showDeleteAccount, setShowDeleteAccount] = useState(false);
  // 🔙 Back button
  const handleBack = () => {
    navigate(-1);
  };

  // 🟢 Switch Plan
  const handleSwitchPlan = () => {
    navigate("/choose-plan", { state: { username } });
  };

  // 🔴 Delete Account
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
  // 🟠 Browse Vehicles Navigation
const goToBrowse = () => {
  navigate("/browse");
};
  return (
    <div className="local-dashboard">
      {/* 🔙 Back Button */}
      <button onClick={handleBack} className="local-back-btn">
        ⬅ Back
      </button>

      {/* Header Section */}
      <div className="local-header">
        <h1 className="local-username">What's Up, {username}! 👋</h1>
        <p className="local-package">Local Package</p>
      </div>

      {/* Primary Buttons */}
     <div className="local-primary-buttons">
  <motion.button
    className="orange-btn"
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.95 }}
    onClick={goToBrowse}
  >
    Browse Vehicles
  </motion.button>

  <motion.button
    className="orange-btn"
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.95 }}
    onClick={() => navigate("/local-rent-vehicle")}
  >
    Rent Vehicles
  </motion.button>

  <motion.button
    className="orange-btn"
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.95 }}
    onClick={()=> navigate("/local-sell-vehicle")}
  >
          Sell Vehicles
        </motion.button>

        <motion.button
  className="orange-btn"
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => navigate("/my-posted-local")}
>
  My Posted Vehicles
</motion.button>

<motion.button
  className="orange-btn"
  whileHover={{ scale: 1.03 }}
  whileTap={{ scale: 0.95 }}
  onClick={() => navigate("/local-saved-vehicles")}
>
  Saved Vehicles
</motion.button>
      </div>
      {showTerms && <TermsAndConditions onClose={() => setShowTerms(false)} />}
        {showAbout && <AboutUs onClose={() => setShowAbout(false)} />}
        {showLogout && <Logout onClose={() => setShowLogout(false)} />}
       {showDeleteAccount && (
  <DeleteAccount onClose={() => setShowDeleteAccount(false)} />
)}
      {/* Secondary Buttons */}
      <div className="local-secondary-buttons">
        {[
           { 
  label: "🔄 Switch Plan", 
  onClick: () => navigate("/local-switch-plan"), 
  className: "switch-plan-btn" 
},
        { label: "Terms & Conditions", onClick: () => setShowTerms(true) },

        { label: "About Us", onClick: () => setShowAbout(true) },
        { label: "Logout", onClick: () => setShowLogout(true) },
          { label: "🗑 Delete Account", onClick: ()=> setShowDeleteAccount(true) },
        ].map((btn, i) => (
          <motion.button
            key={i}
            onClick={btn.onClick}
            className={btn.className || "teal-btn"}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            {btn.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}