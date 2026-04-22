// src/pages/SwitchPlan.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import "../App.css";

export default function SwitchPlan() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser } = useAuth();
const user = currentUser || JSON.parse(localStorage.getItem("currentUser"));
const username = location.state?.username || "User";

  const handleSelect = (plan) => {
    setSelectedPlan(plan);
  };

  const handleConfirm = () => {
  // Step 3: check login
  if (!user) {
    alert("Please login first!");
    navigate("/login");
    return;
  }

  if (selectedPlan === "local") {
    alert("You switched to Local Package!");
    navigate("/local-dashboard", { state: { username: user.username } });
  } else {
    alert("You switched to Business Package!");
    navigate("/business-dashboard", { state: { username: user.username } });
  }
};

  const handleCancel = () => {
    setSelectedPlan(null);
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
      {/* 🔙 BACK BUTTON */}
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

      <h1 style={{ marginBottom: "20px" }}>Choose Your Plan, {username}</h1>

      {/* LOCAL PACKAGE */}
      <div
        style={{
          background: "linear-gradient(135deg, #ff4ad8, #0099cc)",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <h2>Local Package</h2>
        <p>Free for first 150 users</p>
        <p>Rs.150 per ad</p>
        <p>Each ad active for 1 month</p>

        {/* ORANGE LOGIN BUTTON */}
        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "orange",
            color: "#001F3F",
            fontWeight: "bold",
          }}
          onClick={() => handleSelect("local")}
        >
          Login to Local Package
        </button>
      </div>

      {/* BUSINESS PACKAGE */}
      <div
        style={{
          background: "linear-gradient(135deg, #00cc66, #0099cc)",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <h2>Business Package</h2>
        <p>Free for first 150 business users</p>
        <p>Post up to 20 vehicles per month</p>
        <p>Ads stay active for 30 days</p>
        <p>Intro offer: 20% OFF → Rs.2250/month</p>

        {/* ORANGE LOGIN BUTTON */}
        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            backgroundColor: "orange",
            color: "#001F3F",
            fontWeight: "bold",
          }}
          onClick={() => handleSelect("business")}
        >
          Login to Business Package
        </button>
      </div>

      {/* POPUP */}
      {selectedPlan && (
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
              background:
                selectedPlan === "local"
                  ? "linear-gradient(135deg, #ff9be9, #6ee7ff)"
                  : "linear-gradient(135deg, #b4ffdf, #6ee7ff)",
              padding: "25px",
              borderRadius: "12px",
              width: "80%",
              maxWidth: "350px",
              textAlign: "center",
              color: "#001F3F",
            }}
          >
            <h3>
              Are you sure you want to switch to{" "}
              {selectedPlan === "local" ? "Local" : "Business"} Package?
            </h3>

            <button
              style={{
                marginTop: "15px",
                padding: "10px 20px",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                backgroundColor: "#001F3F",
                color: "white",
                width: "100%",
                marginBottom: "10px",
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