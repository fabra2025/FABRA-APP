import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import "../App.css";

export default function ChoosePlan() {
  const navigate = useNavigate();
  const location = useLocation();
  const username = location.state?.username || "User";

  const [showPopup, setShowPopup] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [companyName, setCompanyName] = useState("");
// ✅ If user already logged in, load username from localStorage
  useEffect(() => {
  const storedUser = JSON.parse(localStorage.getItem("currentUser"));
  if (storedUser && !location.state?.username) {
    navigate("/choose-plan", { state: { username: storedUser.username } });
  }
}, []);
  const handleView = (plan) => {
    setSelectedPlan(plan);
    setShowPopup(true);
  };

 const handleContinue = () => {
  if (!selectedPlan) return;

  // Save the chosen plan in localStorage so it persists
  localStorage.setItem("selectedPlan", selectedPlan);

  if (selectedPlan === "business") {
    navigate("/business-dashboard");
  } else if (selectedPlan === "local") {
    navigate("/local-dashboard");
  }
};

  const closePopup = () => {
    setShowPopup(false);
    setCompanyName("");
  };

  return (
    <div className="choose-plan-container">
      {/* 🔶 Title */}
      <motion.h1
        className="dashboard-title-glow"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Welcome to your Dashboard
      </motion.h1>

      <motion.p
        className="dashboard-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        Choose your plan
      </motion.p>

      {/* 🧡 Plans container */}
      <div className="plans-grid">
        {/* 🟠 User Dashboard Box */}
        <motion.div
          className="plan-box user-dashboard-gradient"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="plan-title">User Dashboard</h2>
          <button
            className="view-button"
            onClick={() => navigate("/UserDashboard", { state: { username } })}
          >
            Go to Dashboard
          </button>
        </motion.div>

        {/* 🟩 Business Package */}
        <motion.div
          className="plan-box business-gradient"
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="plan-title glow-text">Business Package</h2>
          <button
            onClick={() => handleView("business")}
            className="view-button"
          >
            View Business Package
          </button>
        </motion.div>

        {/* 🟧 Local Package */}
        <motion.div
          className="plan-box local-gradient"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="plan-title glow-text">Local Package</h2>
          <button onClick={() => handleView("local")} className="view-button">
            View Local Package
          </button>
        </motion.div>
      </div>

      {/* 🔷 Popup Section */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            className="popup-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="popup-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="popup-title">
                {selectedPlan === "business"
                  ? "Business Package Overview"
                  : "Local Package Overview"}
              </h2>

              {selectedPlan === "business" ? (
                <div className="popup-text">
                  <p>
                    💼 <strong>Ideal for registered vehicle businesses.</strong>
                    Manage your listings professionally and reach more clients.
                  </p>
                  <ul>
                    <li>Free for the first 150 users.</li>
                    <li>Post up to 20 vehicles/month.</li>
                    <li>Ads stay active 30 days.</li>
                    <li>Intro offer: Rs. 2250/month (25% off).</li>
                  </ul>
                  <div className="optional-input">
                    <label>Company Name (optional)</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Enter company name"
                    />
                  </div>
                </div>
              ) : (
                <div className="popup-text">
                  <p>
                    🚗 <strong>Perfect for individuals.</strong> Post and connect
                    with renters quickly.
                  </p>
                  <ul>
                    <li>Free for first 150 users.</li>
                    <li>Rs. 150 per ad.</li>
                    <li>Each ad active for 1 month.</li>
                  </ul>
                </div>
              )}

              <div className="popup-buttons">
                <button className="back-btn" onClick={closePopup}>
                  Back
                </button>
                <button className="continue-btn" onClick={handleContinue}>
                  Continue
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
