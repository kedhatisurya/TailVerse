import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import PetProfile from "../models/petModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sendJsonError = (res, statusCode, message) => {
  return res.status(statusCode).json({
    success: false,
    message,
  });
};

const createPetPhotoPath = (filename) => {
  if (!filename) return "";
  return `/uploads/pets/${filename}`;
};

const deleteLocalPetImage = async (petPhoto) => {
  if (!petPhoto) return;

  try {
    const relativePath = petPhoto.replace(/^\//, "");
    const targetPath = path.join(__dirname, "../public", relativePath);
    await fs.rm(targetPath, { force: true });
  } catch (error) {
    console.error("Image delete failed:", error.message);
  }
};

export const createPet = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendJsonError(res, 401, "Unauthorized. Please log in first.");
    }

    const { petName, breed, age, weight, gender, vaccinationStatus, petType } = req.body;

    if (!petName || !breed || age === undefined || weight === undefined || !gender || !vaccinationStatus || !petType) {
      return sendJsonError(res, 400, "All pet fields are required.");
    }

    if (req.file && !["image/jpeg", "image/png", "image/webp"].includes(req.file.mimetype)) {
      return sendJsonError(res, 400, "Only JPG, PNG and WEBP images are allowed");
    }

    if (req.file && req.file.size > 5 * 1024 * 1024) {
      return sendJsonError(res, 400, "Image must be smaller than 5MB");
    }

    const pet = await PetProfile.create({
      owner: userId,
      petPhoto: req.file ? createPetPhotoPath(req.file.filename) : "",
      petName: petName.trim(),
      breed: breed.trim(),
      age: Number(age),
      weight: Number(weight),
      gender,
      vaccinationStatus,
      petType,
    });

    return res.status(201).json({
      success: true,
      message: "Pet created successfully",
      pet,
    });
  } catch (error) {
    console.error("Create pet error:", error);

    if (error.name === "ValidationError") {
      return sendJsonError(res, 400, error.message);
    }

    return sendJsonError(res, 500, "Something went wrong");
  }
};

export const getMyPets = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendJsonError(res, 401, "Unauthorized. Please log in first.");
    }

    const pets = await PetProfile.find({ owner: userId }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      pets,
    });
  } catch (error) {
    console.error("Get my pets error:", error);
    return sendJsonError(res, 500, "Something went wrong");
  }
};

export const getPetById = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendJsonError(res, 401, "Unauthorized. Please log in first.");
    }

    const pet = await PetProfile.findOne({
      _id: req.params.id,
      owner: userId,
    });

    if (!pet) {
      return sendJsonError(res, 404, "Pet not found");
    }

    return res.status(200).json({
      success: true,
      pet,
    });
  } catch (error) {
    console.error("Get pet by id error:", error);

    if (error.name === "CastError") {
      return sendJsonError(res, 400, "Invalid pet id");
    }

    return sendJsonError(res, 500, "Something went wrong");
  }
};

export const updatePet = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendJsonError(res, 401, "Unauthorized. Please log in first.");
    }

    const pet = await PetProfile.findOne({
      _id: req.params.id,
      owner: userId,
    });

    if (!pet) {
      return sendJsonError(res, 404, "Pet not found");
    }

    if (req.file) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(req.file.mimetype)) {
        return sendJsonError(res, 400, "Only JPG, PNG and WEBP images are allowed");
      }

      if (req.file.size > 5 * 1024 * 1024) {
        return sendJsonError(res, 400, "Image must be smaller than 5MB");
      }

      if (pet.petPhoto) {
        await deleteLocalPetImage(pet.petPhoto);
      }

      pet.petPhoto = createPetPhotoPath(req.file.filename);
    }

    if (req.body.petName) pet.petName = req.body.petName.trim();
    if (req.body.breed) pet.breed = req.body.breed.trim();
    if (req.body.age !== undefined) pet.age = Number(req.body.age);
    if (req.body.weight !== undefined) pet.weight = Number(req.body.weight);
    if (req.body.gender) pet.gender = req.body.gender;
    if (req.body.vaccinationStatus) pet.vaccinationStatus = req.body.vaccinationStatus;
    if (req.body.petType) pet.petType = req.body.petType;

    const updatedPet = await pet.save();

    return res.status(200).json({
      success: true,
      message: "Pet updated successfully",
      pet: updatedPet,
    });
  } catch (error) {
    console.error("Update pet error:", error);

    if (error.name === "CastError") {
      return sendJsonError(res, 400, "Invalid pet id");
    }

    if (error.name === "ValidationError") {
      return sendJsonError(res, 400, error.message);
    }

    return sendJsonError(res, 500, "Something went wrong");
  }
};

export const deletePet = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendJsonError(res, 401, "Unauthorized. Please log in first.");
    }

    const pet = await PetProfile.findOne({
      _id: req.params.id,
      owner: userId,
    });

    if (!pet) {
      return sendJsonError(res, 404, "Pet not found");
    }

    if (pet.petPhoto) {
      await deleteLocalPetImage(pet.petPhoto);
    }

    await PetProfile.deleteOne({ _id: pet._id, owner: userId });

    return res.status(200).json({
      success: true,
      message: "Pet deleted successfully",
    });
  } catch (error) {
    console.error("Delete pet error:", error);

    if (error.name === "CastError") {
      return sendJsonError(res, 400, "Invalid pet id");
    }

    return sendJsonError(res, 500, "Something went wrong");
  }
};