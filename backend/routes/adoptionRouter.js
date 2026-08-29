import express from "express";
import {getPetsForAdoption, getPetById} from "../controllers/adoptionController.js";

const adoptionRouter =express.Router();
adoptionRouter.get("/getAdoptedPets",getPetsForAdoption);
adoptionRouter.get("/:id", getPetById);
export default adoptionRouter;