import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../components/Loader";
import AdoptionList from "../components/adoptionList";
import "../styles/adoption.css";

function Adoption() {
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPetsForAdoption = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5172/api/adoption/getAdoptedPets",
          {
            withCredentials: true,
          }
        );

        console.log("Adoption pets:", response.data.pets);
        setPets(response.data.pets || []);
      } catch (requestError) {
        console.error("Error fetching adoption pets:", requestError);
        setError("Unable to load pets for adoption.");
      } finally {
        setLoading(false);
      }
    };

    fetchPetsForAdoption();
  }, []);

  if (error) {
    return <p>{error}</p>;
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="adoption-page">
    <div className="adoption-container">
      {pets.map((pet) => (
        <AdoptionList
          key={pet._id}
          pet={pet}
        />
      ))}
    </div>
    </div>
  );
}

export default Adoption;