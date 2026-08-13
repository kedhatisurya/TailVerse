const mongoose = require("mongoose");

const petProfileSchema = new mongoose.Schema(
  {
    // =========================
    // OWNER
    // =========================
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // =========================
    // BASIC INFORMATION
    // =========================
    name: {
      type: String,
      required: true,
      trim: true,
    },

    breed: {
      type: String,
    
      trim: true,
    },

    dob: {
      type: Date,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    weight: {
      type: String,
      trim: true,
    },

    color: {
      type: String,
      trim: true,
    },

    microchipId: {
      type: String,
      trim: true,
    },

    location: {
      type: String,
      trim: true,
    },

    personality: {
      type: String,
      trim: true,
    },

    photo: {
      type: String,
      default: "",
    },

    // =========================
    // HEALTH INFORMATION
    // =========================
    vaccinationStatus: {
      type: String,
      trim: true,
    },

    lastVetVisit: {
      type: Date,
    },

    nextVaccination: {
      type: Date,
    },

    deworming: {
      type: String,
      trim: true,
    },

    fleaTickProtection: {
      type: String,
      trim: true,
    },

    allergies: {
      type: String,
      trim: true,
    },

    currentMedications: {
      type: String,
      trim: true,
    },

    // =========================
    // DAILY PROFILE
    // =========================
    favoriteFood: {
      type: String,
      trim: true,
    },

    feedingSchedule: {
      type: String,
      trim: true,
    },

    exerciseLevel: {
      type: String,
      trim: true,
    },

    sleepSchedule: {
      type: String,
      trim: true,
    },

    favoriteActivities: {
      type: String,
      trim: true,
    },

    favoriteToys: {
      type: String,
      trim: true,
    },

    trainingLevel: {
      type: String,
      trim: true,
    },

    temperament: {
      type: String,
      trim: true,
    },

    // =========================
    // VACCINATION RECORDS
    // =========================
    vaccinationRecords: [
      {
        vaccine: {
          type: String,
          trim: true,
        },

        given: {
          type: Date,
        },

        next: {
          type: Date,
        },

        status: {
          type: String,
          enum: ["Up to Date", "Due Soon", "Pending"],
          default: "Up to Date",
        },
      },
    ],

    // =========================
    // MEDICAL HISTORY
    // =========================
    medicalHistory: [
      {
        date: {
          type: Date,
        },

        clinic: {
          type: String,
          trim: true,
        },

        reason: {
          type: String,
          trim: true,
        },

        diagnosis: {
          type: String,
          trim: true,
        },

        treatment: {
          type: String,
          trim: true,
        },

        notes: {
          type: String,
          trim: true,
        },
      },
    ],
  },

  {
    timestamps: true,
  }
);

module.exports = mongoose.model("DogProfile", dogProfileSchema);