// src/components/BusinessSellVehicle.js
import React, { useState } from "react";
import "./BusinessRentVehicle.css"; // same CSS as RentVehicle
import { useNavigate, useLocation } from "react-router-dom";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";
import { serverTimestamp } from "firebase/firestore";
import { useAuth } from "../Context/AuthContext";

export default function BusinessSellVehicle({ postedVehicles, setPostedVehicles }) {
  const navigate = useNavigate();
  const location = useLocation();
   const {currentUser}= useAuth();
  const editData = location.state?.editData || null;

  const [formData, setFormData] = useState(editData || {
    businessName: "",
    title: "",
    type: "",
    price: "",
    location: "",
    contact1: "",
    contact2: "",
    fuel: "",
    transmission: "",
    seats: "",
    luggage: "",
    condition: "",
    images: null,
  });

  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files) {
      setFormData({
        ...formData,
        [name]: Array.from(files).map((file) => ({
          name: file.name,
          preview: URL.createObjectURL(file),
        })),
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

if (!currentUser) {
  alert("Authentication not ready. Please refresh and try again.");
  return;
}

  // ✅ convert images to preview URLs
  const safeImages = formData.images ? formData.images.map(img => img.preview || img) : [];

  // ✅ require at least 1 image
  if (!formData.images || formData.images.length < 1) {
    alert("Please upload at least 1 image");
    return;
  }

  const newVehicle = {
    id: editData ? editData.id : Date.now(),
    businessName: formData.businessName || "Anonymous",
    listingType: "sell",
    title: formData.title,
    type: formData.type,
    price: formData.price,
    location: formData.location,
    contact: [formData.contact1, formData.contact2].filter(Boolean),
    fuel: formData.fuel,
    transmission: formData.transmission,
    seats: formData.seats,
    luggage: formData.luggage,
    condition: formData.condition,
    images: safeImages,
    createdAt: editData ? editData.createdAt : new Date().toISOString(),
  };

  try {
    await addDoc(collection(db, "vehicles"), {
      ...newVehicle,
      packageType: "business",  // important
      postType: "sell",         // business sell
      userId: currentUser.username,
      createdAt: serverTimestamp(), // Firestore timestamp
      images: safeImages,       // safe images
    });

   alert("Vehicle posted successfully!");
} catch (error) {
  console.error("FULL ERROR:", error);
  alert(error.message);
  return;
}
  // ✅ update UI list
  setPostedVehicles((prev) => {
    if (editData) {
      return prev.map((v) => (v.id === editData.id ? newVehicle : v));
    }
    return [...prev, newVehicle];
  });

  // ✅ navigate once at the very end
  navigate("/my-posted-business");
};
  return (
    <div className="rent-container">
      <form className="rent-form" onSubmit={handleSubmit}>
        <h2 className="rent-title">Sell Your Vehicle</h2>

        <button
          type="button"
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            backgroundColor: "rgba(0, 31, 63, 0.7)",
            color: "white",
            padding: "8px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold",
          }}
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        {/* Business Name (Optional) */}
        <label>
          Business Name <span className="optional">(Optional)</span>
        </label>
        <input
          type="text"
          name="businessName"
          value={formData.businessName}
          onChange={handleChange}
        />

        {/* Vehicle Title */}
        <label>Vehicle Title</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        {/* Vehicle Type */}
        <label>Vehicle Type</label>
        <input
          type="text"
          name="type"
          value={formData.type}
          onChange={handleChange}
          required
        />

        {/* Price */}
        <label>Price (LKR)</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />

        {/* Location */}
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        {/* Contacts */}
        <label>Primary Contact</label>
        <input
          type="tel"
          name="contact1"
          value={formData.contact1}
          onChange={handleChange}
          required
        />
        <label>Secondary Contact (Optional)</label>
        <input
          type="tel"
          name="contact2"
          value={formData.contact2}
          onChange={handleChange}
        />

        {/* Fuel Type */}
        <select
          name="fuel"
          value={formData.fuel}
          onChange={handleChange}
          required
        >
          <option value="">Select Fuel Type</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
          <option value="Super Petrol">Super Petrol</option>
          <option value="Super Diesel">Super Diesel</option>
          <option value="Electric">Electric</option>
        </select>

        {/* Transmission */}
        <select
          name="transmission"
          value={formData.transmission}
          onChange={handleChange}
          required
        >
          <option value="">Select Transmission</option>
          <option value="Automatic">Automatic</option>
          <option value="Manual">Manual</option>
          <option value="Electric">Electric</option>
        </select>

        {/* Seats */}
        <label>No. of Seats</label>
        <input
          type="number"
          name="seats"
          value={formData.seats}
          onChange={handleChange}
          required
        />

        {/* Luggage */}
        <label>Luggage (Optional)</label>
        <input
          type="number"
          name="luggage"
          value={formData.luggage}
          onChange={handleChange}
        />

        {/* Condition */}
        <label>Condition</label>
        <select
          name="condition"
          value={formData.condition}
          onChange={handleChange}
          required
        >
          <option value="">Select Condition</option>
          <option value="New">New</option>
          <option value="Used">Used</option>
          <option value="Certified Pre-Owned">Certified Pre-Owned</option>
        </select>

        {/* Images */}
        <label>Upload Images</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => {
            const files = Array.from(e.target.files);
            const previews = files.map((file) => ({
              file,
              preview: URL.createObjectURL(file),
            }));
            setFormData((prev) => ({ ...prev, images: previews }));
          }}
        />

        {/* Image Preview & Lightbox */}
        {formData.images && formData.images.length > 0 && (
          <div className="image-slider">
            {formData.images.map((img, index) => (
              <img
                key={index}
                src={img.preview}
                alt={formData.title || "Vehicle Image"}
                style={{ cursor: "pointer", marginRight: "8px", marginTop: "8px", height: "100px", width: "120px", objectFit: "cover" }}
                onClick={() => {
                  setPhotoIndex(index);
                  setIsOpen(true);
                }}
              />
            ))}
          </div>
        )}

        {isOpen && formData.images && (
          <Lightbox
            mainSrc={formData.images[photoIndex].preview}
            nextSrc={formData.images[(photoIndex + 1) % formData.images.length]?.preview}
            prevSrc={formData.images[(photoIndex + formData.images.length - 1) % formData.images.length]?.preview}
            onCloseRequest={() => setIsOpen(false)}
            onMovePrevRequest={() => setPhotoIndex((photoIndex + formData.images.length - 1) % formData.images.length)}
            onMoveNextRequest={() => setPhotoIndex((photoIndex + 1) % formData.images.length)}
          />
        )}

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Vehicle
        </button>
      </form>
    </div>
  );
}