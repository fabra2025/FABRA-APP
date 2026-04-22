import React from "react";
import { useNavigate } from "react-router-dom";

export default function DeleteAccount({ onClose }) {
  const navigate = useNavigate();

  const handleDelete = () => {
    navigate("/"); 
  };

  return (
    <div className="popup-overlay">
      <div className="popup-box">

        <h2 className="delete-title">
          Are you sure you want to delete your Fabra account?
        </h2>

        <div className="popup-buttons">
          <button className="popup-yes" onClick={handleDelete}>
            Yes
          </button>

          <button className="popup-no" onClick={onClose}>
            No
          </button>
        </div>

      </div>
    </div>
  );
}