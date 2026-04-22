import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Logout({onClose}){
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleYes = () => {
    logout(); // clear user from context and localStorage
    navigate("/"); // redirect to home page
  };

const handleNo = () => {
  onClose();
};

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)", // dark overlay
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 50, 0.7)", // transparent navy blue
          padding: "30px 25px",
          borderRadius: "12px",
          textAlign: "center",
          width: "90%",
          maxWidth: "400px",
          color: "darkorange",
        }}
      >
        <h2 style={{ marginBottom: "25px" , color: "orange", textshadown: "none"}}>Are you sure you want to log out?</h2>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button
            onClick={handleYes}
            style={{
              flex: 1,
              marginRight: "10px",
              padding: "10px 0",
              backgroundColor: "gray",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Yes
          </button>
          <button
            onClick={handleNo}
            style={{
              flex: 1,
              marginLeft: "10px",
              padding: "10px 0",
              backgroundColor: "gray",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}