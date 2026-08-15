import express from "express";
import upload from "../middleware/upload.js";
import requireAuth from "../middleware/authMiddleware.js";
import {
  createPet,
  getMyPets,
  getPetById,
  updatePet,
  deletePet,
} from "../controllers/petController.js";

const router = express.Router();

router.post("/", requireAuth, upload.single("petPhoto"), createPet);
router.get("/", requireAuth, getMyPets);
router.get("/:id", requireAuth, getPetById);
router.put("/:id", requireAuth, upload.single("petPhoto"), updatePet);
router.delete("/:id", requireAuth, deletePet);

export default router;
