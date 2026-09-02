import express from "express";
import { getPetsForAdoption, getPetById, applyForAdoption } from "../controllers/adoptionController.js";
import requireAuth from "../middleware/authMiddleware.js";

const adoptionRouter = express.Router();
adoptionRouter.get("/getAdoptedPets", getPetsForAdoption);
adoptionRouter.post("/apply", requireAuth, applyForAdoption);
adoptionRouter.get("/:id", getPetById);

export default adoptionRouter;