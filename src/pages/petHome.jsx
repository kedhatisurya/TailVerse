import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/PetHome.css";

function PetHome() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPets = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5172/api/pets/",
          {
            withCredentials: true,
          }
        );

        setPets(response.data.pets || []);
      } catch (err) {
        console.error("Error fetching pets:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPets();
  }, []);

  if (loading) {
    return (
      <div className="pet-home">
        <div className="pet-loading">
          <div className="loading-spinner"></div>
          <p>Loading your pets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pet-home">

      {/* Page Header */}
      <div className="pet-home-header">

        <div className="pet-header-content">
          <span className="pet-header-label">
            YOUR COMPANIONS
          </span>

          <h1>My Pets</h1>

          <p>
            Keep track of your furry friends and their details
            all in one place.
          </p>
        </div>

        <button
          className="add-pet-btn"
          onClick={() => navigate("/add-pets")}
        >
          <span className="add-icon">+</span>
          Add Pet
        </button>

      </div>


      {/* Pet Count */}
      {pets.length > 0 && (
        <div className="pets-count">
          <div className="count-icon">🐾</div>

          <div>
            <strong>
              {pets.length} {pets.length === 1 ? "Pet" : "Pets"}
            </strong>
            <span>registered in your profile</span>
          </div>
        </div>
      )}


      {/* No Pets */}
      {pets.length === 0 ? (

        <div className="empty-pets">

          <div className="empty-illustration">
            <div className="empty-circle">
              🐶
            </div>

            <div className="floating-paw paw-one">
              🐾
            </div>

            <div className="floating-paw paw-two">
              🐾
            </div>
          </div>

          <h2>No pets registered yet</h2>

          <p>
            Your pet family is waiting to grow!
            Add your first furry friend and keep
            all their information in one place.
          </p>

          <button
            className="empty-add-btn"
            onClick={() => navigate("/add-pets")}
          >
            <span>+</span>
            Add Your First Pet
          </button>

        </div>

      ) : (

        /* Pets Grid */
        <div className="pets-grid">

          {pets.map((pet) => (

            <div className="pet-card" key={pet._id}>

              {/* Image */}
              <div className="pet-image-container">

                <img
                  src={
                    pet.petPhoto
                      ? `http://localhost:5172/${pet.petPhoto}`
                      : "/default-pet.png"
                  }
                  alt={pet.petName}
                  className="pet-image"
                />

                <div className="pet-photo-badge">
                  🐾
                </div>

              </div>


              {/* Details */}
              <div className="pet-details">

                <div className="pet-name-section">

                  <div>
                    <span className="pet-type">
                      {pet.species || "Pet"}
                    </span>

                    <h2>{pet.petName}</h2>
                  </div>

                </div>


                {/* Information */}
                <div className="pet-info">

                  {pet.breed && (
                    <div className="info-item">

                      <div className="info-icon breed-icon">
                        🧬
                      </div>

                      <div className="info-content">
                        <span>Breed</span>
                        <strong>{pet.breed}</strong>
                      </div>

                    </div>
                  )}


                  {pet.age !== undefined && (
                    <div className="info-item">

                      <div className="info-icon age-icon">
                        🎂
                      </div>

                      <div className="info-content">
                        <span>Age</span>
                        <strong>
                          {pet.age} {pet.age === 1 ? "year" : "years"}
                        </strong>
                      </div>

                    </div>
                  )}


                  {pet.gender && (
                    <div className="info-item">

                      <div className="info-icon gender-icon">
                        ♡
                      </div>

                      <div className="info-content">
                        <span>Gender</span>
                        <strong>{pet.gender}</strong>
                      </div>

                    </div>
                  )}


                  {pet.color && (
                    <div className="info-item">

                      <div className="info-icon color-icon">
                        🎨
                      </div>

                      <div className="info-content">
                        <span>Color</span>
                        <strong>{pet.color}</strong>
                      </div>

                    </div>
                  )}

                </div>


                {/* View Details */}
                <button
                  className="view-pet-btn"
                  onClick={() => navigate(`/pets/${pet._id}`)}
                >
                  <span>View Pet Details</span>
                  <span className="arrow">→</span>
                </button>

              </div>

            </div>

          ))}


          {/* Add Another Pet Card */}
          <div
            className="add-pet-card"
            onClick={() => navigate("/add-pets")}
          >

            <div className="add-pet-card-icon">
              +
            </div>

            <h3>Add Another Pet</h3>

            <p>
              Bring another furry friend
              into your TailVerse family.
            </p>

          </div>

        </div>

      )}

    </div>
  );
}

export default PetHome;