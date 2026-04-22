import React, { useState } from "react";
import "./LocalRentVehicle.css";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { serverTimestamp } from "firebase/firestore";

export default function LocalRentVehicle({ postedVehicles, setPostedVehicles }) {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser= getAuth().currentUser;
  const editData = location.state?.editData || null;

  const [formData, setFormData] = useState(
    editData || {
      title: "",
      type: "",
      priceType: "perDay",
      price: "",
      location: "",
      contact: "",
      fuel: "",
      transmission: "",
      seats: "",
      images: null,
    }
  );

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
      type: "rent",
      listingType: "rent",
      title: formData.title,
      model: formData.vehicleType,
      priceType: formData.priceType,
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
    postType: "rent",
    userId: currentUser?.uid || "guest",
    createdAt: serverTimestamp(),
    images: safeImages,
  });

  alert("Vehicle posted successfully!");
} catch (error) {
  console.error("Error posting vehicle: ", error);
  alert("Failed to post vehicle. Try again.");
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
        <h2 className="rent-title">Rent Your Vehicle</h2>

        <button
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            backgroundColor: "rgba(0, 31, 63, 0.7)", // transparent navy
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
        <label>Price</label>
        <div className="price-row">
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            placeholder="Enter price"
          />
          <select
            name="priceType"
            value={formData.priceType}
            onChange={handleChange}
          >
            <option value="perDay">Per Day</option>
            <option value="perWeek">Per Week</option>
            <option value="perMonth">Per Month</option>
          </select>
        </div>

        {/* Location */}
        <label>Location</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          required
        />

        {/* Primary Contact */}
        <label>Primary Contact</label>
        <input
          type="tel"
          name="contact1"
          value={formData.contact1 || ""}
          onChange={(e) =>
            setFormData({ ...formData, contact1: e.target.value })
          }
          required
        />

        {/* Secondary Contact (Optional) */}
        <label>Secondary Contact (optional)</label>
        <input
          type="tel"
          name="contact2"
          value={formData.contact2 || ""}
          onChange={(e) =>
            setFormData({ ...formData, contact2: e.target.value })
          }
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

        {/* Images */}
        <label>Upload Images (Valid for 30 days)</label>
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

            setFormData((prev) => ({
              ...prev,
              images: previews,
            }));
          }}
        />

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Vehicle
        </button>
      </form>
    </div>
  );
}