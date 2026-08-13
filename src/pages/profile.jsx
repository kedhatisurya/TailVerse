import React, { useEffect, useState } from "react";
import {
  PawPrint,
  Camera,
  Pencil,
  Save,
  ArrowLeft,
  Dog,
  Dna,
  Cake,
  Scale,
  VenusAndMars,
  Syringe,
  MapPin,
  Palette,
  ScanLine,
  Smile,
  Utensils,
  Clock,
  Dumbbell,
  Moon,
  Gamepad2,
  ToyBrick,
  GraduationCap,
  ShieldCheck,
  Bug,
  AlertTriangle,
  Pill,
  Stethoscope,
  CalendarDays,
  Plus,
  Trash2,
  Loader2,
  AlertCircle,
} from "lucide-react";
import "../styles/profile.css";
const API_BASE = "/api/dogs";

const emptyBasics = {
  name: "",
  breed: "",
  dob: "",
  gender: "",
  weight: "",
  color: "",
  microchipId: "",
  location: "",
  personality: "",
};

const emptyHealth = {
  vaccinationStatus: "",
  lastVetVisit: "",
  nextVaccination: "",
  deworming: "",
  fleaTickProtection: "",
  allergies: "",
  currentMedications: "",
};

const emptyDaily = {
  favoriteFood: "",
  feedingSchedule: "",
  exerciseLevel: "",
  sleepSchedule: "",
  favoriteActivities: "",
  favoriteToys: "",
  trainingLevel: "",
  temperament: "",
};

const emptyVaccination = {
  vaccine: "",
  given: "",
  next: "",
  status: "Up to Date",
};

const emptyMedicalRecord = {
  date: "",
  clinic: "",
  reason: "",
  diagnosis: "",
  treatment: "",
  notes: "",
};

const healthFields = [
  ["vaccinationStatus", "Vaccination Status", Syringe],
  ["lastVetVisit", "Last Vet Visit", Stethoscope],
  ["nextVaccination", "Next Vaccination", CalendarDays],
  ["deworming", "Deworming", ShieldCheck],
  ["fleaTickProtection", "Flea & Tick Protection", Bug],
  ["allergies", "Allergies", AlertTriangle],
  ["currentMedications", "Current Medications", Pill],
];

const dailyFields = [
  ["favoriteFood", "Favorite Food", Utensils],
  ["feedingSchedule", "Feeding Schedule", Clock],
  ["exerciseLevel", "Exercise Level", Dumbbell],
  ["sleepSchedule", "Sleep Schedule", Moon],
  ["favoriteActivities", "Favorite Activities", Gamepad2],
  ["favoriteToys", "Favorite Toys", ToyBrick],
  ["trainingLevel", "Training Level", GraduationCap],
  ["temperament", "Temperament", Smile],
];

function calculateAge(dob) {
  if (!dob) return "";
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return "";

  const years = (Date.now() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25);

  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12));
    return `${months} Month${months === 1 ? "" : "s"}`;
  }

  const value = Math.floor(years);
  return `${value} Year${value === 1 ? "" : "s"}`;
}

async function fetchDogRequest() {
  const response = await fetch(API_BASE);

  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Could not load the pet profile.");

  const data = await response.json();
  return data && Object.keys(data).length ? data : null;
}

async function createDogProfile(formData) {
  const response = await fetch(API_BASE, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) throw new Error("Could not create the pet profile.");
  return response.json();
}

async function updateDogProfile(id, formData) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!response.ok) throw new Error("Could not update the pet profile.");
  return response.json();
}

function Field({ label, icon: Icon, children }) {
  return (
    <div className="tv-form-group">
      <label className="tv-form-label">
        <Icon className="tv-form-label-icon" />
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ name, value, onChange, placeholder, type = "text", required = false }) {
  return (
    <div className="tv-input-wrap">
      <input
        className="tv-form-input"
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      <div className="tv-input-focus-bar" />
    </div>
  );
}

function Select({ name, value, onChange, children, required = false }) {
  return (
    <div className="tv-select-wrap">
      <select
        className="tv-form-select"
        name={name}
        value={value}
        onChange={onChange}
        required={required}
      >
        {children}
      </select>
    </div>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="tv-form-section-header">
      <div>
        <h3 className="tv-section-title">{title}</h3>
        {subtitle && <p className="tv-form-section-subtitle">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function DogForm({ existingDog, onSaved, onCancel }) {
  const editing = Boolean(existingDog?._id);

  const [formData, setFormData] = useState(emptyBasics);
  const [healthData, setHealthData] = useState(emptyHealth);
  const [dailyData, setDailyData] = useState(emptyDaily);
  const [vaccinations, setVaccinations] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!existingDog) {
      setFormData(emptyBasics);
      setHealthData(emptyHealth);
      setDailyData(emptyDaily);
      setVaccinations([]);
      setMedicalRecords([]);
      setPhoto(null);
      setPhotoPreview("");
      return;
    }

    setFormData({
      ...emptyBasics,
      name: existingDog.name || "",
      breed: existingDog.breed || "",
      dob: existingDog.dob ? existingDog.dob.slice(0, 10) : "",
      gender: existingDog.gender || "",
      weight: existingDog.weight || "",
      color: existingDog.color || "",
      microchipId: existingDog.microchipId || "",
      location: existingDog.location || "",
      personality: existingDog.personality || "",
    });

    setHealthData({ ...emptyHealth, ...(existingDog.healthOverview || {}) });
    setDailyData({ ...emptyDaily, ...(existingDog.dailyProfile || {}) });
    setVaccinations(existingDog.vaccinationRecords || []);
    setMedicalRecords(existingDog.medicalHistory || []);
    setPhotoPreview(existingDog.photo || "");
  }, [existingDog]);

  function changeBasic(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  function changeHealth(event) {
    const { name, value } = event.target;
    setHealthData((previous) => ({ ...previous, [name]: value }));
  }

  function changeDaily(event) {
    const { name, value } = event.target;
    setDailyData((previous) => ({ ...previous, [name]: value }));
  }

  function changePhoto(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    setError("");
    setPhoto(file);
    setPhotoPreview(URL.createObjectURL(file));
  }

  function addVaccination() {
    setVaccinations((previous) => [...previous, { ...emptyVaccination }]);
  }

  function removeVaccination(index) {
    setVaccinations((previous) => previous.filter((_, i) => i !== index));
  }

  function updateVaccination(index, field, value) {
    setVaccinations((previous) =>
      previous.map((record, i) =>
        i === index ? { ...record, [field]: value } : record
      )
    );
  }

  function addMedicalRecord() {
    setMedicalRecords((previous) => [...previous, { ...emptyMedicalRecord }]);
  }

  function removeMedicalRecord(index) {
    setMedicalRecords((previous) => previous.filter((_, i) => i !== index));
  }

  function updateMedicalRecord(index, field, value) {
    setMedicalRecords((previous) =>
      previous.map((record, i) =>
        i === index ? { ...record, [field]: value } : record
      )
    );
  }

  async function submit(event) {
    event.preventDefault();

    if (!formData.name.trim() || !formData.breed.trim()) {
      setError("Dog name and breed are required.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        payload.append(key, value);
      });

      payload.append("healthOverview", JSON.stringify(healthData));
      payload.append("dailyProfile", JSON.stringify(dailyData));
      payload.append("vaccinationRecords", JSON.stringify(vaccinations));
      payload.append("medicalHistory", JSON.stringify(medicalRecords));

      if (photo) payload.append("photo", photo);

      const saved = editing
        ? await updateDogProfile(existingDog._id, payload)
        : await createDogProfile(payload);

      onSaved(saved);
    } catch (submitError) {
      setError(submitError.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="tv-page">
      <section className="tv-profile-hero">
        <div className="tv-hero-decor">
          <PawPrint className="tv-hero-paw one" />
          <PawPrint className="tv-hero-paw two" />
        </div>

        <div className="tv-hero-inner">
          <div className="tv-hero-badge">
            <PawPrint />
            TailVerse Pet Profile
          </div>

          <h1 className="tv-hero-title">
            {editing ? "Edit Your Pet" : "Add Your Pet"}
          </h1>

          <p className="tv-hero-subtitle">
            Add your furry friend's details and keep everything about their
            profile in one place.
          </p>
        </div>
      </section>

      <main className="tv-main">
        <div className="tv-form-card">
          <div className="tv-form-card-header">
            <div className="tv-form-card-header-icon">
              <PawPrint />
            </div>

            <div>
              <h2 className="tv-form-card-title">Pet Information</h2>
              <p className="tv-form-card-subtitle">
                Fill in your pet's details below
              </p>
            </div>
          </div>

          {error && (
            <div className="tv-error-banner">
              <AlertCircle />
              <span>{error}</span>
            </div>
          )}

          <form className="tv-form" onSubmit={submit}>
            <div className="tv-form-section tv-photo-section">
              <SectionHeader
                title="Pet Photo"
                subtitle="Upload a clear photo of your pet"
              />

              <div className="tv-photo-upload-area">
                <input
                  id="dog-photo-input"
                  type="file"
                  accept="image/*"
                  onChange={changePhoto}
                  className="tv-photo-input"
                />

                <label htmlFor="dog-photo-input" className="tv-photo-upload">
                  {photoPreview ? (
                    <img
                      src={photoPreview}
                      alt="Pet preview"
                      className="tv-photo-preview"
                    />
                  ) : (
                    <div className="tv-photo-placeholder">
                      <div className="tv-photo-icon">
                        <Camera />
                      </div>
                      <strong>Upload Pet Photo</strong>
                      <span>JPG or PNG</span>
                    </div>
                  )}

                  <span className="tv-photo-change">
                    <Pencil />
                    {photoPreview ? "Change Photo" : "Choose Photo"}
                  </span>
                </label>
              </div>
            </div>

            <div className="tv-form-section">
              <SectionHeader
                title="Basic Information"
                subtitle="Tell us the basics about your pet"
              />

              <div className="tv-form-grid">
                <Field label="Pet Name" icon={Dog}>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={changeBasic}
                    placeholder="Enter pet name"
                    required
                  />
                </Field>

                <Field label="Breed" icon={Dna}>
                  <Input
                    name="breed"
                    value={formData.breed}
                    onChange={changeBasic}
                    placeholder="Golden Retriever"
                    required
                  />
                </Field>

                <Field label="Date of Birth" icon={Cake}>
                  <Input
                    name="dob"
                    value={formData.dob}
                    onChange={changeBasic}
                    type="date"
                  />
                </Field>

                <Field label="Gender" icon={VenusAndMars}>
                  <Select
                    name="gender"
                    value={formData.gender}
                    onChange={changeBasic}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </Select>
                </Field>

                <Field label="Weight" icon={Scale}>
                  <Input
                    name="weight"
                    value={formData.weight}
                    onChange={changeBasic}
                    placeholder="e.g. 10 kg"
                  />
                </Field>

                <Field label="Color" icon={Palette}>
                  <Input
                    name="color"
                    value={formData.color}
                    onChange={changeBasic}
                    placeholder="Golden, Black & White..."
                  />
                </Field>

                <Field label="Microchip ID" icon={ScanLine}>
                  <Input
                    name="microchipId"
                    value={formData.microchipId}
                    onChange={changeBasic}
                    placeholder="Enter microchip ID"
                  />
                </Field>

                <Field label="Location" icon={MapPin}>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={changeBasic}
                    placeholder="Hyderabad, India"
                  />
                </Field>
              </div>

              <Field label="Personality" icon={Smile}>
                <textarea
                  className="tv-form-textarea"
                  name="personality"
                  value={formData.personality}
                  onChange={changeBasic}
                  placeholder="Playful, affectionate, curious..."
                  rows={4}
                />
              </Field>
            </div>

            <div className="tv-form-section">
              <SectionHeader
                title="Health Information"
                subtitle="Keep important health details updated"
              />

              <div className="tv-form-grid">
                {healthFields.map(([name, label, Icon]) => (
                  <Field key={name} label={label} icon={Icon}>
                    <Input
                      name={name}
                      value={healthData[name]}
                      onChange={changeHealth}
                      placeholder={`Enter ${label.toLowerCase()}`}
                    />
                  </Field>
                ))}
              </div>
            </div>

            <div className="tv-form-section">
              <SectionHeader
                title="Daily Profile"
                subtitle="Help TailVerse understand your pet's routine"
              />

              <div className="tv-form-grid">
                {dailyFields.map(([name, label, Icon]) => (
                  <Field key={name} label={label} icon={Icon}>
                    <Input
                      name={name}
                      value={dailyData[name]}
                      onChange={changeDaily}
                      placeholder={`Enter ${label.toLowerCase()}`}
                    />
                  </Field>
                ))}
              </div>
            </div>

            <div className="tv-form-section">
              <SectionHeader
                title="Vaccination Records"
                subtitle="Store vaccination information for quick access"
                action={
                  <button
                    type="button"
                    className="tv-btn tv-btn-add"
                    onClick={addVaccination}
                  >
                    <Plus />
                    Add Vaccine
                  </button>
                }
              />

              {vaccinations.length === 0 ? (
                <p className="tv-empty-note">
                  No vaccination records added yet.
                </p>
              ) : (
                vaccinations.map((record, index) => (
                  <div className="tv-record-card" key={index}>
                    <div className="tv-record-header">
                      <strong>Vaccine {index + 1}</strong>
                      <button
                        type="button"
                        className="tv-remove-btn"
                        onClick={() => removeVaccination(index)}
                      >
                        <Trash2 />
                      </button>
                    </div>

                    <div className="tv-form-grid">
                      <Field label="Vaccine" icon={Syringe}>
                        <Input
                          value={record.vaccine}
                          onChange={(e) =>
                            updateVaccination(index, "vaccine", e.target.value)
                          }
                          placeholder="Rabies"
                        />
                      </Field>

                      <Field label="Date Given" icon={CalendarDays}>
                        <Input
                          value={record.given}
                          onChange={(e) =>
                            updateVaccination(index, "given", e.target.value)
                          }
                          placeholder="12 Jan 2026"
                        />
                      </Field>

                      <Field label="Next Due" icon={CalendarDays}>
                        <Input
                          value={record.next}
                          onChange={(e) =>
                            updateVaccination(index, "next", e.target.value)
                          }
                          placeholder="12 Jan 2027"
                        />
                      </Field>

                      <Field label="Status" icon={ShieldCheck}>
                        <Select
                          value={record.status}
                          onChange={(e) =>
                            updateVaccination(index, "status", e.target.value)
                          }
                        >
                          <option value="Up to Date">Up to Date</option>
                          <option value="Due Soon">Due Soon</option>
                          <option value="Pending">Pending</option>
                        </Select>
                      </Field>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="tv-form-section">
              <SectionHeader
                title="Medical History"
                subtitle="Keep previous visits and treatments organized"
                action={
                  <button
                    type="button"
                    className="tv-btn tv-btn-add"
                    onClick={addMedicalRecord}
                  >
                    <Plus />
                    Add Record
                  </button>
                }
              />

              {medicalRecords.length === 0 ? (
                <p className="tv-empty-note">
                  No medical records added yet.
                </p>
              ) : (
                medicalRecords.map((record, index) => (
                  <div className="tv-record-card" key={index}>
                    <div className="tv-record-header">
                      <strong>Medical Record {index + 1}</strong>
                      <button
                        type="button"
                        className="tv-remove-btn"
                        onClick={() => removeMedicalRecord(index)}
                      >
                        <Trash2 />
                      </button>
                    </div>

                    <div className="tv-form-grid">
                      <Field label="Date" icon={CalendarDays}>
                        <Input
                          value={record.date}
                          onChange={(e) =>
                            updateMedicalRecord(index, "date", e.target.value)
                          }
                          placeholder="18 Jun 2026"
                        />
                      </Field>

                      <Field label="Clinic" icon={Stethoscope}>
                        <Input
                          value={record.clinic}
                          onChange={(e) =>
                            updateMedicalRecord(index, "clinic", e.target.value)
                          }
                          placeholder="Veterinary clinic"
                        />
                      </Field>

                      <Field label="Reason for Visit" icon={PawPrint}>
                        <Input
                          value={record.reason}
                          onChange={(e) =>
                            updateMedicalRecord(index, "reason", e.target.value)
                          }
                          placeholder="Regular checkup"
                        />
                      </Field>

                      <Field label="Diagnosis" icon={AlertCircle}>
                        <Input
                          value={record.diagnosis}
                          onChange={(e) =>
                            updateMedicalRecord(index, "diagnosis", e.target.value)
                          }
                          placeholder="Diagnosis"
                        />
                      </Field>

                      <Field label="Treatment" icon={Pill}>
                        <Input
                          value={record.treatment}
                          onChange={(e) =>
                            updateMedicalRecord(index, "treatment", e.target.value)
                          }
                          placeholder="Treatment provided"
                        />
                      </Field>

                      <div className="tv-form-group tv-form-group-full">
                        <label className="tv-form-label">
                          <Smile className="tv-form-label-icon" />
                          Notes
                        </label>
                        <textarea
                          className="tv-form-textarea"
                          value={record.notes}
                          onChange={(e) =>
                            updateMedicalRecord(index, "notes", e.target.value)
                          }
                          placeholder="Additional notes..."
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="tv-form-actions">
              {editing && (
                <button
                  type="button"
                  className="tv-btn tv-btn-outline"
                  onClick={onCancel}
                >
                  <ArrowLeft />
                  Cancel
                </button>
              )}

              <button
                type="submit"
                className="tv-btn tv-btn-primary"
                disabled={saving}
              >
                {saving ? (
                  <>
                    <Loader2 className="tv-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save />
                    {editing ? "Save Changes" : "Create Pet Profile"}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}

export default function DogProfilePage() {
  const [dog, setDog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  async function loadDog() {
    setLoading(true);
    setError("");

    try {
      const data = await fetchDogRequest();
      setDog(data);

      if (!data) setShowForm(true);
    } catch (loadError) {
      setError(loadError.message || "Could not load your pet.");
      setShowForm(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDog();
  }, []);

  if (loading) {
    return (
      <div className="tv-loading">
        <Loader2 className="tv-spin" />
        <p>Loading your pet profile...</p>
      </div>
    );
  }

  return (
    <>
      {error && !showForm && (
        <div className="tv-error-banner">
          <AlertCircle />
          {error}
        </div>
      )}

      {showForm && (
        <DogForm
          existingDog={dog}
          onSaved={(savedDog) => {
            setDog(savedDog);
            setShowForm(false);
          }}
          onCancel={() => setShowForm(false)}
        />
      )}

      {dog && !showForm && (
        <div className="tv-page">
          <section className="tv-profile-hero">
            <div className="tv-hero-inner">
              <div className="tv-hero-badge">
                <PawPrint />
                TailVerse Pet Profile
              </div>

              <div className="tv-profile-photo-wrap">
                {dog.photo ? (
                  <img
                    src={dog.photo}
                    alt={dog.name}
                    className="tv-profile-photo"
                  />
                ) : (
                  <div className="tv-profile-photo tv-photo-placeholder">
                    <PawPrint />
                  </div>
                )}
              </div>

              <h1 className="tv-hero-title">{dog.name}</h1>

              <p className="tv-hero-subtitle">
                {dog.breed}
                {calculateAge(dog.dob)
                  ? ` · ${calculateAge(dog.dob)}`
                  : ""}
              </p>

              <div className="tv-tags">
                {dog.gender && (
                  <span className="tv-tag gender">{dog.gender}</span>
                )}
                {dog.location && (
                  <span className="tv-tag location">
                    <MapPin />
                    {dog.location}
                  </span>
                )}
              </div>

              <button
                className="tv-btn tv-btn-primary"
                type="button"
                onClick={() => setShowForm(true)}
              >
                <Pencil />
                Edit Profile
              </button>
            </div>
          </section>

          <main className="tv-main">
            <div className="tv-card">
              <SectionHeader
                title={`About ${dog.name}`}
                subtitle="Your pet's basic information"
              />

              <div className="tv-info-grid">
                {[
                  ["Name", dog.name, PawPrint],
                  ["Breed", dog.breed, Dna],
                  ["Age", calculateAge(dog.dob), Cake],
                  ["Gender", dog.gender, VenusAndMars],
                  ["Weight", dog.weight, Scale],
                  ["Color", dog.color, Palette],
                  ["Microchip ID", dog.microchipId, ScanLine],
                  ["Location", dog.location, MapPin],
                  ["Personality", dog.personality, Smile],
                ]
                  .filter((item) => item[1])
                  .map(([label, value, Icon]) => (
                    <div className="tv-info-row" key={label}>
                      <span className="tv-info-icon">
                        <Icon />
                      </span>
                      <div>
                        <p className="tv-info-label">{label}</p>
                        <p className="tv-info-value">{value}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </main>
        </div>
      )}
    </>
  );
}