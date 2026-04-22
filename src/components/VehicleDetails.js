// src/components/VehicleDetails.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSaved } from "../Context/SavedContext";
import { useAuth } from "../Context/AuthContext";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";

export default function VehicleDetails( {vehicles }) {
  const {currentUser} = useAuth ();
  const { id } = useParams();
  const navigate = useNavigate();
  const { addVehicle } = useSaved();
  const [imageIndex, setImageIndex]= useState(0);
  const [isOpen, setIsOpen] = useState(false);
const [photoIndex, setPhotoIndex] = useState(0);
const safeVehicles = Array.isArray(vehicles) ? vehicles : [];
const vehicle = safeVehicles.find((v) => String(v.id) === String(id));

  // ✅ 3. If vehicle not found
  if (!vehicle) {
    return (
      <div
        style={{
          backgroundColor: "#001F3F",
          color: "white",
          textAlign: "center",
          padding: "60px",
        }}
      >
        <h2>Vehicle not found 🚗</h2>
        <button
          onClick={() => navigate(-1)}
          style={{
            marginTop: "20px",
            backgroundColor: "#FF6600",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Go Back
        </button>
      </div>
    );
  }

  // ✅ 4. Save vehicle handler
  const handleSave = () => {
    addVehicle(vehicle);
    alert("✅ Vehicle saved to your dashboard!");
  };

  // ✅ 5. Display vehicle details
  return (

    <div
      style={{
        backgroundColor: "#001F3F",
        color: "white",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      {/* 🔙 Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          backgroundColor: "white",
          color: "#001F3F",
          border: "none",
          padding: "8px 15px",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        ← Back
      </button>

      {/* 🔹 Vehicle Details Card */}
      <div
        style={{
          backgroundColor: "white",
          color: "#001F3F",
          borderRadius: "10px",
          padding: "25px",
          maxWidth: "700px",
          margin: "0 auto",
          boxShadow: "0 3px 8px rgba(0,0,0,0.3)",
        }}
      >
        <div style={{ position: "relative" }}>
  <button
    onClick={() =>
      setImageIndex((prev) => Math.max(prev - 1, 0))
    }
    style={{ position: "absolute", left: 0, top: "45%" }}
  >
    ‹
  </button>

  <img
  src={vehicle.images?.[imageIndex]?.preview || "https://via.placeholder.com/600x400"}
  alt={vehicle.title || "Vehicle Image"}
  style={{
    cursor: "pointer",
    width: "100%",
    height: "350px",
    objectFit: "cover",
    borderRadius: "10px",
  }}
  onClick={() => {
    setPhotoIndex(imageIndex); // or 0 if single image
    setIsOpen(true);
  }}
/>
{isOpen && vehicle.images && (
  <Lightbox
    mainSrc={vehicle.images[photoIndex].preview}
    nextSrc={vehicle.images[(photoIndex + 1) % vehicle.images.length].preview}
    prevSrc={vehicle.images[(photoIndex + vehicle.images.length - 1) % vehicle.images.length].preview}
    onCloseRequest={() => setIsOpen(false)}
    onMovePrevRequest={() =>
      setPhotoIndex((photoIndex + vehicle.images.length - 1) % vehicle.images.length)
    }
    onMoveNextRequest={() =>
      setPhotoIndex((photoIndex + 1) % vehicle.images.length)
    }
  />
)}
  <button
    onClick={() =>
      setImageIndex((prev) =>
        Math.min(prev + 1, vehicle.images.length - 1)
      )
    }
    style={{ position: "absolute", right: 0, top: "45%" }}
  >
    ›
  </button>
</div>
       <h2 style={{ color: "#FF6600" }}>
  {vehicle.title} {vehicle.model}
</h2>

<p><strong>Business:</strong> {vehicle.businessName}</p>
<p><strong>Vehicle title:</strong> {vehicle.model}</p>
<p><strong>Location:</strong> {vehicle.location}</p>
<p><strong>Fuel Type:</strong> {vehicle.fuel}</p>
<p><strong>Transmission:</strong> {vehicle.transmission}</p>
<p><strong>Seats:</strong> {vehicle.seats}</p>
{vehicle.contact && (
  <p>
    <strong>Contact:</strong>{" "}
    {Array.isArray(vehicle.contact) ? vehicle.contact.join(", ") : vehicle.contact}
  </p>
)}

<p>
  <strong>Price:</strong>{" "}
  <span style={{ color: "#FF6600", fontWeight: "bold" }}>
    LKR {vehicle.price} ({vehicle.priceType})
  </span>
</p>

     <button
          onClick={handleSave}
          style={{
            marginTop: "20px",
            backgroundColor: "#FF6600",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
            width: "100%",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          💾 Save Vehicle
        </button>
      </div>
    </div>
  );
}