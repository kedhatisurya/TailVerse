import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import axios from "axios";
import "../styles/adoptionForm.css";

function AdoptionForm() {
  const { petId } = useParams();
   const navigate =useNavigate();
  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",

    age: "",
    occupation: "",

    city: "",
    state: "",

    residenceType: "",
    ownership: "",

    hasExperience: "",
    currentPets: "",
    petDetails: "",

    familyMembers: "",
    childrenAtHome: "",

    reasonForAdoption: "",
    dailyCareTime: "",
    monthlyBudget: "",

    agreeToTerms: false,
  });

  useEffect(() => {
    const fetchPet = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5172/api/adoption/${petId}`
        );

        setPet(response.data.pet);
      } catch (error) {
        console.error("Error fetching pet:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPet();
  }, [petId]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.agreeToTerms) {
    alert("Please agree to the terms before submitting.");
    return;
  }

  try {
    console.log("Submitting adoption application with credentials:", {
      petId,
      ...formData,
    });

    const response = await axios.post(
      "http://localhost:5172/api/adoption/apply",
      {
        petId,
        ...formData,
      },
      {
        withCredentials: true,
      }
    );

    
    navigate('/adoptionSuccesful');
   

  } catch (error) {
    console.error("Error submitting adoption application:", error);

    alert(
      error.response?.data?.message ||
      "Failed to submit adoption application."
    );
  }
};

  if (loading) {
    return <h3>Loading...</h3>;
  }

  if (!pet) {
    return <h3>Pet not found</h3>;
  }

  return (
    <div className="adoption-form-page">
      {/* PET INFORMATION */}

      <div className="selected-pet">
        <img
          src={
            pet.petPhoto
              ? `http://localhost:5172/${pet.petPhoto}`
              : "/default-pet.jpg"
          }
          alt={pet.petName}
        />

        <div>
          <h2>You are applying to adopt {pet.petName}</h2>

          <p>
            <strong>Breed:</strong> {pet.breed}
          </p>

          <p>
            <strong>Gender:</strong> {pet.gender}
          </p>

          <p>
            <strong>Location:</strong>{" "}
            {pet.location?.city}, {pet.location?.state}
          </p>
        </div>
      </div>

      {/* ADOPTION FORM */}

      <form onSubmit={handleSubmit}>

        <h2>Adoption Application</h2>

        {/* PERSONAL DETAILS */}

        <h3>Personal Information</h3>

        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="age"
          placeholder="Your Age"
          value={formData.age}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="occupation"
          placeholder="Occupation"
          value={formData.occupation}
          onChange={handleChange}
          required
        />

        {/* LOCATION */}

        <h3>Location</h3>

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={handleChange}
          required
        />

        {/* LIVING SITUATION */}

        <h3>Living Situation</h3>

        <select
          name="residenceType"
          value={formData.residenceType}
          onChange={handleChange}
          required
        >
          <option value="">Select Residence Type</option>
          <option value="Apartment">Apartment</option>
          <option value="Independent House">Independent House</option>
          <option value="Shared Accommodation">
            Shared Accommodation
          </option>
          <option value="Other">Other</option>
        </select>

        <select
          name="ownership"
          value={formData.ownership}
          onChange={handleChange}
          required
        >
          <option value="">Do you own or rent your home?</option>
          <option value="Own">Own</option>
          <option value="Rent">Rent</option>
        </select>

        {/* PET EXPERIENCE */}

        <h3>Pet Experience</h3>

        <select
          name="hasExperience"
          value={formData.hasExperience}
          onChange={handleChange}
          required
        >
          <option value="">
            Have you owned a pet before?
          </option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <select
          name="currentPets"
          value={formData.currentPets}
          onChange={handleChange}
          required
        >
          <option value="">
            Do you currently have pets?
          </option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <textarea
          name="petDetails"
          placeholder="If you currently have pets, please provide details"
          value={formData.petDetails}
          onChange={handleChange}
        />

        {/* FAMILY */}

        <h3>Family Information</h3>

        <input
          type="number"
          name="familyMembers"
          placeholder="Number of people in your household"
          value={formData.familyMembers}
          onChange={handleChange}
          required
        />

        <select
          name="childrenAtHome"
          value={formData.childrenAtHome}
          onChange={handleChange}
          required
        >
          <option value="">
            Are there children at home?
          </option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        {/* ADOPTION QUESTIONS */}

        <h3>About the Adoption</h3>

        <textarea
          name="reasonForAdoption"
          placeholder={`Why do you want to adopt ${pet.petName}?`}
          value={formData.reasonForAdoption}
          onChange={handleChange}
          required
        />

        <select
          name="dailyCareTime"
          value={formData.dailyCareTime}
          onChange={handleChange}
          required
        >
          <option value="">
            How much time can you spend with the pet daily?
          </option>

          <option value="Less than 1 hour">
            Less than 1 hour
          </option>

          <option value="1-3 hours">
            1-3 hours
          </option>

          <option value="3-5 hours">
            3-5 hours
          </option>

          <option value="More than 5 hours">
            More than 5 hours
          </option>
        </select>

        <select
          name="monthlyBudget"
          value={formData.monthlyBudget}
          onChange={handleChange}
          required
        >
          <option value="">
            Are you financially prepared for pet care?
          </option>

          <option value="Yes">
            Yes
          </option>

          <option value="No">
            No
          </option>
        </select>

        {/* AGREEMENT */}

        <div className="agreement">
          <input
            type="checkbox"
            name="agreeToTerms"
            checked={formData.agreeToTerms}
            onChange={handleChange}
            required
          />

          <label>
            I confirm that the information provided is correct and I
            understand that submitting this application does not guarantee
            adoption.
          </label>
        </div>

        <button type="submit">
          Submit Adoption Request
        </button>
      </form>
    </div>
  );
}

export default AdoptionForm;