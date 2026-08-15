import mongoose from "mongoose";

const petProfileSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    petPhoto: {
      type: String,
      default: "",
    },
    petName: {
      type: String,
      required: true,
      trim: true,
    },
    breed: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    weight: {
      type: Number,
      required: true,
      min: 0,
    },
    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true,
    },
    vaccinationStatus: {
      type: String,
      enum: ["Vaccinated", "Not Vaccinated"],
      required: true,
    },
    petType: {
      type: String,
      enum: ["Dog", "Cat", "Bird", "Other"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const PetProfile = mongoose.model("PetProfile", petProfileSchema);

export default PetProfile;