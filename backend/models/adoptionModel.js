import mongoose from "mongoose";
const adoptionSchema=mongoose.Schema({
     petName: {
      type: String,
      required: true,
      trim: true
    },

    breed: {
      type: String,
      required: true
    },

    age: {
      type: Number,
      required: true
    },

    gender: {
      type: String,
      enum: ["Male", "Female"],
      required: true
    },

    size: {
      type: String,
      enum: ["Small", "Medium", "Large"],
      required: true
    },

    color: String,

    weight: Number,

    location: {
      city: String,
      state: String
    },

    description: {
      type: String,
      required: true
    },

    personality: [String],

    vaccinated: {
      type: Boolean,
      default: false
    },

    neutered: {
      type: Boolean,
      default: false
    },

    healthStatus: {
      type: String,
      default: "Healthy"
    },

    petPhoto: String,

    adoptionStatus: {
      type: String,
      enum: ["Available", "Pending", "Adopted"],
      default: "Available"
    },

    shelterName: String,

    contactNumber: String
  },
  {
    timestamps: true,
    collection: "adoption"
  }
);
const adoption=mongoose.model("adoption",adoptionSchema);
export default adoption;
