import React from "react";
import "./TermsAndConditions.css"; // Reuse the same CSS

export default function AboutUs({ onClose }) {
  return (
    <div className="terms-popup-container">
      <div className="terms-popup">

        {/* 🟧 Header */}
        <h2 style={{ color: "orange", marginBottom: "10px" }}>About Us</h2>

        {/* 🟩 Content */}
        <div style={{ color: "gray", fontSize: "14px", lineHeight: "1.6" }}>
          <p>
            Welcome to <strong>Fabra</strong>, Sri Lanka’s premier peer-to-peer vehicle rental,
            buying, and selling platform.
          </p>

          <p>With Fabra, users can:</p>
          <ul>
            <li>Browse and book vehicles for rental</li>
            <li>Post vehicles for rent or sale</li>
            <li>Buy and sell vehicles securely</li>
          </ul>

          <p>
            We focus on <strong>trust, transparency, and convenience</strong>, offering verified
            profiles, vehicle badges, and secure processes. Whether you're renting, buying, or
            selling, Fabra makes the experience smooth and reliable.
          </p>

          <p>
            Contact us at:{" "}
            <span style={{ color: "orange" }}>fabra2025.lk@gmail.com</span>
          </p>
        </div>

        {/* 🟦 Back / Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 left-3 text-white font-semibold bg-black/40 px-3 py-1 rounded-lg"
        >
          Back
        </button>

      </div>
    </div>
  );
}