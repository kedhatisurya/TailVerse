import adoption from "../models/adoptionModel.js";
   export const getPetsForAdoption = async (req, res) => {
  try {
    const pets = await adoption.find({});
    return res.status(200).json({
      success: true,
      pets
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message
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


