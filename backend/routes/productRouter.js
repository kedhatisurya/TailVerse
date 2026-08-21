import express from "express";
const productRouter = express.Router();
import {getAllProducts} from "../controllers/productController.js";
productRouter.get("/getAllProducts",getAllProducts);
export default productRouter;