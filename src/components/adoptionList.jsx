import React from "react";
import "../styles/adoptionList.css";
import { Link } from "react-router-dom";

function AdoptionList({ pet }) {
  return (
    <div className="adoption-card">
      <div className="adoption-image-container">
        <img
          src={
            pet.petPhoto
              ? `http://localhost:5172/${pet.petPhoto}`
              : "/default-pet.jpg"
          }
          alt={pet.petName}
          className="adoption-image"
        />

        <span className="adoption-badge">Available</span>
      </div>

      <div className="adoption-content">
        <div className="adoption-header">
          <h2>{pet.petName}</h2>
          <span className="gender">{pet.gender}</span>
        </div>

        <p className="breed">{pet.breed}</p>

        <div className="pet-details">
          <div className="detail">
            <span className="detail-label">Age</span>
            <span className="detail-value">{pet.dob || "Not specified"}</span>
          </div>

          <div className="detail">
            <span className="detail-label">Weight</span>
            <span className="detail-value">
              {pet.weight ? `${pet.weight} kg` : "Not specified"}
            </span>
          </div>

          <div className="detail">
            <span className="detail-label">Location</span>
            <span className="detail-value">
             {pet.location
  ? `${pet.location.city}, ${pet.location.state}`
  : "Not specified"}
            </span>
          </div>
        </div>

        {pet.personality && (
          <p className="personality">
            <strong>Personality:</strong> {pet.personality}
          </p>
        )}

        <Link className="adopt-button" to={`/adoptForm/${pet._id}`}>
     Adopt Me
  </Link>
      </div>
    </div>
  );
}

export default AdoptionList;