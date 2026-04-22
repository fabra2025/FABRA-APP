// src/pages/LocalSavedVehicles.js
import React from "react";
import { useNavigate } from "react-router-dom";
import { useSaved } from "../Context/SavedContext";
import "./LocalSavedVehicles.css";

export default function LocalSavedVehicles() {
  const navigate = useNavigate();
  const { savedVehicles, removeVehicle } = useSaved();

  const viewDetails = (id) => {
    navigate(`/vehicle-details/${id}`);
  };

  return (
    <div className="local-saved-vehicles-container">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "20px",
          right: "20px",
          background: "transparent",
          border: "none",
          color: "white",
          fontSize: "20px",
          cursor: "pointer",
          zIndex: 1000
        }}
      >
        ← Back
      </button>

      <h2 className="saved-vehicles-title">your saved vehicles</h2>

      {savedVehicles.length === 0 ? (
        <p>No saved vehicles yet.</p>
      ) : (
        <div className="vehicle-list">
          {savedVehicles.map((v) => (
            <div key={v.id} className="vehicle-card">
              <img
                src={v.images?.[0]?.preview || "https://via.placeholder.com/300"}
                alt={v.title}
              />
              <h3>{v.title}</h3>
              <button className="view-btn" onClick={() => viewDetails(v.id)}>View Details</button>
              <button className="remove-btn" onClick={() => removeVehicle(v.id)}>Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}