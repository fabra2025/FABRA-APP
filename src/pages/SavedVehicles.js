import React from "react";
import { useNavigate } from "react-router-dom";
import { useSaved } from "../Context/SavedContext"; // ✅ Import the global context
import { useAuth } from "../Context/AuthContext";
import "../App.css";

export default function SavedVehicles() {
  const navigate = useNavigate();
  const { savedVehicles, removeVehicle } = useSaved(); // ✅ Get saved vehicles & remove function

  const viewDetails = (id) => {
    navigate(`/vehicle-details/${id}`); // ✅ Navigate to the details page
  };

  return (
    <div
      className="saved-vehicles-container"
      style={{
        backgroundColor: "#001F3F",
        minHeight: "100vh",
        padding: "20px",
        color: "white",
      }}
    >
      {/* 🔹 Header */}
      <div
        className="saved-header"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2 className="page-title" style={{ color: "#FF6600" }}>
          Your Saved Vehicles
        </h2>
        <button
          className="back-btn"
          onClick={() => navigate("/userdashboard")}
          style={{
            backgroundColor: "white",
            color: "#001F3F",
            border: "none",
            padding: "8px 15px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* 🔸 Vehicle List */}
      {savedVehicles.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            marginTop: "50px",
            fontSize: "18px",
            color: "#ccc",
          }}
        >
          You haven’t saved any vehicles yet 🚗
        </div>
      ) : (
        <div
          className="vehicle-list"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
          }}
        >
          {savedVehicles.map((vehicle) => (
            <div
              className="vehicle-card"
              key={vehicle.id}
              style={{
                backgroundColor: "white",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
                color: "#001F3F",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              }}
            >
              <img
  src={vehicle.images?.[0]?.preview || "https://via.placeholder.com/300"}
  alt={vehicle.name || vehicle.title || "Vehicle Image"}
  style={{
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "8px",
  }}
/>
              <h3>{vehicle.name}</h3>
              <p>{vehicle.location}</p>
              <p className="vehicle-price">{vehicle.price}</p>

              {/* 🟠 Buttons */}
              <div className="vehicle-buttons" style={{ marginTop: "10px" }}>
                <button
                  className="view-btn"
                  onClick={() => viewDetails(vehicle.id)}
                  style={{
                    backgroundColor: "#FF6600",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    marginBottom: "8px",
                    width: "100%",
                  }}
                >
                  View Details
                </button>

                <button
                  className="remove-btn"
                  onClick={() => removeVehicle(vehicle.id)}
                  style={{
                    backgroundColor: "red",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    width: "100%",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}