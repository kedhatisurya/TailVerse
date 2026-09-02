
import React from "react";
import "../styles/adoptionSucess.css";

function AdoptionSuccesful() {
  return (
    <div className="adoption-success-page">
      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h2>Application Submitted!</h2>

        <p>
          Your adoption application has been successfully submitted.
          We’ll review your application and get back to you soon.
        </p>

        <div className="success-info">
          <span>🐾</span>

          <div>
            <h4>Thank you for choosing adoption!</h4>
            <p>
              Your application helps give a pet a loving and caring home.
            </p>
          </div>
        </div>

        <button onClick={() => window.location.href = "/adoption"}>
          Browse More Pets
        </button>

      </div>
    </div>
  );
}

export default AdoptionSuccesful;

