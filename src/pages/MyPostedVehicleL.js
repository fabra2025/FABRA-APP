// src/pages/MyPostedVehicleL.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./MyPostedVehicleL.css";

export default function MyPostedVehicleL({ postedVehicles, setPostedVehicles }) {
  const [imageIndex, setImageIndex] = useState({});
  const navigate = useNavigate();

  const handleDelete = (id) => {
    const ok = window.confirm("Are you sure you want to delete this post?");
    if (!ok) return;

    setPostedVehicles((prev) => prev.filter((v) => v.id !== id));
  };

  const handleEdit = (vehicle) => {
    const confirmEdit = window.confirm(
      "Are you sure you want to edit this post?"
    );
    if (!confirmEdit) return;

    navigate("/local-rent-vehicle", { state: { editData: vehicle } });
  };

  return (
    <div className="mpvl-page">
      {/* Back Button */}
      <button className="mpvl-back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <h1>My Posted Local Vehicles</h1>

      {postedVehicles.length === 0 ? (
        <p>No vehicles posted yet.</p>
      ) : (
        <div className="mpvl-grid">
          {postedVehicles.map((v) => (
            <div className="mpvl-card" key={v.id}>
              <div className="image-slider">
                <button
                  onClick={() =>
                    setImageIndex((prev) => ({
                      ...prev,
                      [v.id]: Math.max((prev[v.id] || 0) - 1, 0),
                    }))
                  }
                >
                  ‹
                </button>

                <img
                  src={
                    v.images?.[imageIndex[v.id] || 0]?.preview ||
                    "https://via.placeholder.com/400"
                  }
                  alt={v.title}
                  onClick={() => navigate(`/vehicle-details/${v.id}`, { state: v })}
                />

                <button
                  onClick={() =>
                    setImageIndex((prev) => ({
                      ...prev,
                      [v.id]: Math.min(
                        (prev[v.id] || 0) + 1,
                        v.images.length - 1
                      ),
                    }))
                  }
                >
                  ›
                </button>
              </div>

              <div className="mpvl-body">
                <h3>{v.title}</h3>

                <span
                  className={`badge ${
                    v.type === "sell" ? "badge-sell" : "badge-rent"
                  }`}
                >
                  {v.type === "sell" ? "For Sale" : "For Rent"}
                </span>

                <p><b>Business:</b> {v.businessName}</p>
                <p><b>Location:</b> {v.location}</p>
                <p>
                  <b>Price:</b> LKR {v.price}{" "}
                  <small>({v.priceType})</small>
                </p>
                <p>
                  <b>Posted On:</b>{" "}
                  {new Date(v.createdAt).toLocaleDateString()}
                </p>

                <div className="mpvl-actions">
                  <button onClick={() => handleEdit(v)}>Edit</button>
                  <button onClick={() => handleDelete(v.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}