// src/pages/LocalSwitchPlan.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import "./LocalSwitchPlan.css"

export default function LocalSwitchPlan() {
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const user = currentUser || JSON.parse(localStorage.getItem("currentUser"));

  const handleLoginBusiness = () => {
    if (!user) {
      alert("Please login first!");
      navigate("/login");
      return;
    }
    setShowPopup(true);
  };

  const handleConfirm = () => {
    setShowPopup(false);
    navigate("/business-dashboard", { state: { username: user.username } });
  };

  const handleCancel = () => {
    setShowPopup(false);
  };

  return (
    <div
      style={{
        backgroundColor: "#001F3F",
        minHeight: "100vh",
        padding: "25px",
        color: "white",
        position: "relative",
      }}
    >
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          right: "20px",
          top: "20px",
          backgroundColor: "orange",
          padding: "8px 15px",
          borderRadius: "8px",
          border: "none",
          color: "#001F3F",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Back
      </button>

      {/* HEADER */}
      <h1
        style={{
          color: "gold",
          textAlign: "center",
          fontWeight: "bold",
          textShadow: "0 0 10px gold",
          marginBottom: "20px",
        }}
      >
        Upgrade to Business Package 👑
      </h1>

      {/* BUSINESS PACKAGE CARD */}
      <div
        style={{
          background: "linear-gradient(135deg, #00cc66, #0099cc)",
          padding: "25px",
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "orange",
            fontWeight: "bold",
            textShadow: "0 0 10px orange",
            fontSize: "1.5rem",
          }}
        >
          Business Package
        </h2>
        <p style={{ color: "white", margin: "10px 0" }}>
          Free for first 150 business users
        </p>
        <p style={{ color: "white", margin: "10px 0" }}>
          Post up to 20 vehicles per month
        </p>
        <p style={{ color: "white", margin: "10px 0" }}>
          Ads stay active for 30 days
        </p>
        <p style={{ color: "white", margin: "10px 0" }}>
          Intro Offer: 20% OFF → Rs. 2,250/month
        </p>

        {/* LOGIN BUTTON */}
        <button
          style={{
            marginTop: "15px",
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "orange",
            color: "#001F3F",
            fontWeight: "bold",
            fontSize: "1rem",
          }}
          onClick={handleLoginBusiness}
        >
          Login to Business Package
        </button>
      </div>

      {/* POPUP CONFIRMATION */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.65)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "linear-gradient(135deg, #b4ffdf, #6ee7ff)",
              padding: "25px",
              borderRadius: "12px",
              width: "80%",
              maxWidth: "350px",
              textAlign: "center",
              color: "#001F3F",
            }}
          >
            <h3 style={{ marginBottom: "20px" }}>
              Are you sure you want to switch to Business Package?
            </h3>

            <button
              style={{
                marginBottom: "10px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: "#001F3F",
                color: "white",
                width: "100%",
                fontWeight: "bold",
              }}
              onClick={handleConfirm}
            >
              Yes
            </button>

            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                border: "1px solid #001F3F",
                cursor: "pointer",
                backgroundColor: "white",
                color: "#001F3F",
                width: "100%",
                fontWeight: "bold",
              }}
              onClick={handleCancel}
            >
              No
            </button>
          </div>
        </div>
      )}
    </div>
  );
}