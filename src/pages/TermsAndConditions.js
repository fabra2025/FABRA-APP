// src/pages/TermsAndConditions.js
import React from "react";
import "./TermsAndConditions.css";

const TermsAndConditions = ({ onClose }) => {
  return (
    <div className="tc-overlay">
      <div className="tc-box">
        <h2 className="tc-title">Terms & Conditions</h2>

        <div className="tc-content">
          <p>
            Welcome to Fabra. By accessing or using our platform, you agree to the following terms:
          </p>

          <ul>
            <li>All users must provide accurate and truthful vehicle and personal information.</li>
            <li>Fabra acts only as a connecting platform and is not responsible for any disputes between users.</li>
            <li>Vehicle owners are fully responsible for the condition, legal documentation, and safety of their vehicles.</li>
            <li>Renters must inspect vehicles before accepting them and report any issues immediately.</li>
            <li>Any misuse of the platform or fraudulent activity will result in account termination.</li>
            <li>Payments, refunds, and cancellations must follow Fabra's official policy.</li>
            <li>Fabra may update these terms at any time; continued use means acceptance.</li>
          </ul>

          <p>
            By continuing, you confirm that you have read and agreed to these terms and conditions.
          </p>
        </div>

        <button className="tc-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default TermsAndConditions;