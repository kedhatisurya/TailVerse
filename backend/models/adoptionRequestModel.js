import mongoose from "mongoose";

const adoptionRequestSchema = new mongoose.Schema(
  {
    // Pet the user wants to adopt
    petId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "adoption",
      required: true,
    },

    // User who is applying
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Personal Information
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 18,
    },

    occupation: {
      type: String,
      required: true,
      trim: true,
    },

    // Location
    city: {
      type: String,
      required: true,
      trim: true,
    },

    state: {
      type: String,
      required: true,
      trim: true,
    },

    // Living Situation
    residenceType: {
      type: String,
      enum: [
        "Apartment",
        "Independent House",
        "Shared Accommodation",
        "Other",
      ],
      required: true,
    },

    ownership: {
      type: String,
      enum: ["Own", "Rent"],
      required: true,
    },

    // Pet Experience
    hasExperience: {
      type: String,
      enum: ["Yes", "No"],
      required: true,
    },

    currentPets: {
      type: String,
      enum: ["Yes", "No"],
      required: true,
    },

    petDetails: {
      type: String,
      trim: true,
    },

    // Family Information
    familyMembers: {
      type: Number,
      required: true,
      min: 1,
    },

    childrenAtHome: {
      type: String,
      enum: ["Yes", "No"],
      required: true,
    },

    // Adoption Information
    reasonForAdoption: {
      type: String,
      required: true,
      trim: true,
    },

    dailyCareTime: {
      type: String,
      enum: [
        "Less than 1 hour",
        "1-3 hours",
        "3-5 hours",
        "More than 5 hours",
      ],
      required: true,
    },

    monthlyBudget: {
      type: String,
      required: true,
    },

    // Application Status
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const AdoptionRequest = mongoose.model(
  "AdoptionRequest",
  adoptionRequestSchema
);

export default AdoptionRequest;