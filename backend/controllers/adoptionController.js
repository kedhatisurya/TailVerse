import adoption from "../models/adoptionModel.js";
import AdoptionRequest from "../models/adoptionRequestModel.js";

export const getPetsForAdoption = async (req, res) => {
  try {
    const pets = await adoption.find({});
    return res.status(200).json({
      success: true,
      pets,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getPetById = async (req, res) => {
  try {
    const pet = await adoption.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: "Pet not found",
      });
    }

    res.status(200).json({
      success: true,
      pet,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch pet",
    });
  }
};

export const applyForAdoption = async (req, res) => {
  try {
   
    if (!req.session || !req.session.user || !req.session.user.id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized. Please log in first.",
      });
    }

    const application = await AdoptionRequest.create({
      ...req.body,
      userId: req.session.user.id,
    });

    res.status(201).json({
      success: true,
      message: "Successfully applied",
      application,
    });
  } catch (err) {
    console.error("ADOPTION APPLICATION ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Failed to submit application",
    });
  }
};

