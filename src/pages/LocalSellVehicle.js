// src/components/LocalSellVehicle.js
import React, { useState } from "react";
import "./BusinessRentVehicle.css"; // reuse same CSS
import { useNavigate, useLocation } from "react-router-dom";
import Lightbox from "react-image-lightbox";
import "react-image-lightbox/style.css";
import "./LocalSellVehicle.css"
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

export default function LocalSellVehicle({ postedVehicles, setPostedVehicles, currentUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const editData = location.state?.editData || null;
  const user = currentUser || JSON.parse(localStorage.getItem("currentUser"));

  const [formData, setFormData] = useState(
    editData || {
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
    }
  );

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

  const safeImages = formData.images ? formData.images.map(img => img.preview || img) : [];

  if (!formData.images || formData.images.length < 3) {
    alert("Please upload at least 3 images");
    return;
  }

  const newVehicle = {
    id: editData ? editData.id : Date.now(),
    title: formData.title,
    type: formData.type,
    price: formData.price,
    location: formData.location,
    contact: [formData.contact1, formData.contact2].filter(Boolean),
    fuel: formData.fuel,
    transmission: formData.transmission,
    seats: formData.seats,
    images: safeImages,
    createdAt: editData ? editData.createdAt : new Date().toISOString(),
  };

  try {
    await addDoc(collection(db, "vehicles"), {
      ...newVehicle,
      packageType: "local",
      postType: "sell",
      userId: currentUser?.uid || "guest",
      createdAt: serverTimestamp(),
      images: safeImages,
    });

    alert("Vehicle posted successfully!");
  } catch (error) {
    console.error("Error posting vehicle: ", error);
    alert("Failed to post vehicle. Try again.");
    return;
  }

  setPostedVehicles((prev) => {
    if (editData) {
      return prev.map((v) => (v.id === editData.id ? newVehicle : v));
    }
    return [...prev, newVehicle];
  });

  navigate("/my-posted-local");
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

        {/* Fuel */}
        <select name="fuel" value={formData.fuel} onChange={handleChange} required>
          <option value="">Select Fuel Type</option>
          <option value="Petrol">Petrol</option>
          <option value="Diesel">Diesel</option>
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
        <select
          name="condition"
          value={formData.condition}
          onChange={handleChange}
          required
        >
          <option value="">Select Condition</option>
          <option value="New">New</option>
          <option value="Used">Used</option>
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
              preview: URL.createObjectURL(file),
            }));
            setFormData((prev) => ({ ...prev, images: previews }));
          }}
        />

        {/* Preview */}
        {formData.images && (
          <div className="image-slider">
            {formData.images.map((img, index) => (
              <img
                key={index}
                src={img.preview}
                alt="preview"
                style={{ height: 100, width: 120, cursor: "pointer" }}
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
            onCloseRequest={() => setIsOpen(false)}
          />
        )}

        <button type="submit" className="submit-btn">
          Submit Vehicle
        </button>
      </form>
    </div>
  );
}