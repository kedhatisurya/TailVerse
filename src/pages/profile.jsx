import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/profile.css";

const API_BASE_URL = "http://localhost:5172";

const Profile = ({ user, onSubmit }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    petPhoto: null,
    petName: "",
    breed: "",
    age: "",
    weight: "",
    gender: "",
    vaccinationStatus: "",
    petType: "",
  });

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "petPhoto") {
      const file = files?.[0];
      if (file) {
        if (preview) URL.revokeObjectURL(preview);
        setPreview(URL.createObjectURL(file));
        setFormData((prev) => ({ ...prev, petPhoto: file }));
      }
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (onSubmit) {
        await onSubmit(formData);
        return;
      }

      const payload = new FormData();

      if (formData.petPhoto) payload.append("petPhoto", formData.petPhoto);
      payload.append("petName", formData.petName);
      payload.append("breed", formData.breed);
      payload.append("age", formData.age);
      payload.append("weight", formData.weight);
      payload.append("gender", formData.gender);
      payload.append("vaccinationStatus", formData.vaccinationStatus);
      payload.append("petType", formData.petType);

      const response = await axios.post(`${API_BASE_URL}/api/pets`, payload, {
        withCredentials: true,
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.data?.success) {
        setSuccess(response.data.message || "Pet added successfully");
        setFormData({
          petPhoto: null,
          petName: "",
          breed: "",
          age: "",
          weight: "",
          gender: "",
          vaccinationStatus: "",
          petType: "",
        });
        if (preview) {
          URL.revokeObjectURL(preview);
          setPreview("");
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || "Something went wrong while saving your pet.";
      setError(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="add-pet-page">
    

      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero__decor" aria-hidden="true">
          <span className="hero__paw hero__paw--1">🐾</span>
          <span className="hero__paw hero__paw--2">🐾</span>
          <span className="hero__paw hero__paw--3">🐾</span>
          <span className="hero__paw hero__paw--4">🐾</span>
        </div>

        <div className="container hero__inner">
          <div className="hero__badge">
            <i className="fa-solid fa-paw" />
            PawGo Pet Profile
          </div>

          <h1 className="hero__title">Add Your Pet</h1>

          <p className="hero__subtitle">
            Help us know your furry friend better.
            <br />
            Add your pet details and begin their PawGo journey.
          </p>
        </div>
      </section>

      {/* ================= MAIN ================= */}
      <main className="main">
        <div className="container">
          <div className="form-card">
            {/* Card Header */}
            <div className="form-card__header">
              <div className="form-card__header-icon">
                <i className="fa-solid fa-paw" />
              </div>

              <div>
                <h2 className="form-card__title">Pet Information</h2>
                <p className="form-card__subtitle">
                  Fill in your pet&apos;s details below
                </p>
              </div>
            </div>

            {/* Form */}
            <form className="pet-form" onSubmit={handleSubmit}>
              {/* Photo Upload */}
              <div className="photo-upload-area">
                <input
                  type="file"
                  id="petPhoto"
                  name="petPhoto"
                  className="photo-upload__input"
                  accept="image/*"
                  onChange={handleChange}
                />

                <label htmlFor="petPhoto" className="photo-upload__label">
                  <div className="photo-upload__preview">
                    {preview ? (
                      <img
                        src={preview}
                        alt="Pet Preview"
                        className="photo-upload__img"
                      />
                    ) : (
                      <div className="photo-upload__placeholder">
                        <div className="photo-upload__icon-wrap">
                          <i className="fa-solid fa-camera" />
                        </div>

                        <div className="photo-upload__text">
                          Upload Pet Photo
                        </div>

                        <div className="photo-upload__hint">
                          JPG, PNG up to 5MB
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="photo-upload__change">
                    <i className="fa-solid fa-pen" />
                    {preview ? "Change Photo" : "Choose Photo"}
                  </div>
                </label>
              </div>

              {/* Form Grid */}
              <div className="form-grid">
                {/* Pet Name */}
                <div className="form-group">
                  <label className="form-label" htmlFor="petName">
                    <i className="fa-solid fa-signature form-label__icon" />
                    Pet Name
                  </label>

                  <div className="input-wrap">
                    <input
                      id="petName"
                      type="text"
                      name="petName"
                      className="form-input"
                      placeholder="Enter pet name"
                      value={formData.petName}
                      onChange={handleChange}
                      required
                    />
                    <div className="input-focus-bar" />
                  </div>
                </div>

                {/* Breed */}
                <div className="form-group">
                  <label className="form-label" htmlFor="breed">
                    <i className="fa-solid fa-dna form-label__icon" />
                    Breed
                  </label>

                  <div className="input-wrap">
                    <input
                      id="breed"
                      type="text"
                      name="breed"
                      className="form-input"
                      placeholder="Golden Retriever"
                      value={formData.breed}
                      onChange={handleChange}
                      required
                    />
                    <div className="input-focus-bar" />
                  </div>
                </div>

                {/* Age */}
                <div className="form-group">
                  <label className="form-label" htmlFor="age">
                    <i className="fa-solid fa-cake-candles form-label__icon" />
                    Age
                  </label>

                  <div className="input-wrap input-wrap--suffix">
                    <input
                      id="age"
                      type="number"
                      min="0"
                      name="age"
                      className="form-input"
                      placeholder="2"
                      value={formData.age}
                      onChange={handleChange}
                      required
                    />
                    <span className="input-suffix">yrs</span>
                    <div className="input-focus-bar" />
                  </div>
                </div>

                {/* Weight */}
                <div className="form-group">
                  <label className="form-label" htmlFor="weight">
                    <i className="fa-solid fa-weight-scale form-label__icon" />
                    Weight
                  </label>

                  <div className="input-wrap input-wrap--suffix">
                    <input
                      id="weight"
                      type="number"
                      min="0"
                      step="0.1"
                      name="weight"
                      className="form-input"
                      placeholder="10"
                      value={formData.weight}
                      onChange={handleChange}
                      required
                    />
                    <span className="input-suffix">kg</span>
                    <div className="input-focus-bar" />
                  </div>
                </div>

                {/* Gender */}
                <div className="form-group">
                  <label className="form-label" htmlFor="gender">
                    <i className="fa-solid fa-venus-mars form-label__icon" />
                    Gender
                  </label>

                  <div className="select-wrap">
                    <select
                      id="gender"
                      name="gender"
                      className="form-select"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select gender
                      </option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>

                    <span className="select-arrow">
                      <i className="fa-solid fa-chevron-down" />
                    </span>
                  </div>
                </div>

                {/* Vaccination */}
                <div className="form-group">
                  <label className="form-label" htmlFor="vaccinationStatus">
                    <i className="fa-solid fa-syringe form-label__icon" />
                    Vaccination Status
                  </label>

                  <div className="select-wrap">
                    <select
                      id="vaccinationStatus"
                      name="vaccinationStatus"
                      className="form-select"
                      value={formData.vaccinationStatus}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>
                        Select status
                      </option>
                      <option value="Vaccinated">Vaccinated</option>
                      <option value="Not Vaccinated">Not Vaccinated</option>
                    </select>

                    <span className="select-arrow">
                      <i className="fa-solid fa-chevron-down" />
                    </span>
                  </div>
                </div>

                {/* Pet Type */}
                <div className="form-group form-group--full">
                  <span className="form-label">
                    <i className="fa-solid fa-paw form-label__icon" />
                    Pet Type
                  </span>

                  <div className="pet-type-group">
                    {[
                      ["Dog", "🐶"],
                      ["Cat", "🐱"],
                      ["Bird", "🐦"],
                      ["Other", "🐾"],
                    ].map(([type, emoji]) => (
                      <label
                        className={`pet-type-chip ${
                          formData.petType === type ? "is-selected" : ""
                        }`}
                        key={type}
                      >
                        <input
                          type="radio"
                          name="petType"
                          value={type}
                          checked={formData.petType === type}
                          onChange={handleChange}
                          required
                        />
                        <span>
                          {emoji} {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {error && <div className="form-message form-message--error">{error}</div>}
              {success && <div className="form-message form-message--success">{success}</div>}

              {/* Buttons */}
              <div className="form-actions">
                <a href="/" className="btn btn--cancel">
                  <i className="fa-solid fa-arrow-left" />
                  Back
                </a>

                <button
                  type="submit"
                  className={`btn btn--submit ${saving ? "is-saving" : ""}`}
                  disabled={saving}
                >
                  <span className="btn__text">
                    <i className="fa-solid fa-save" />
                    {saving ? "Saving..." : "Submit"}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__logo">🐾 TailVerse</div>

          <div className="footer__copy">
            © 2026 TailVerse. Because your pet deserves the best.
          </div>

          <div className="footer__links">
            <a href="#">Privacy</a>
            <a href="#">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Profile;