import express from "express";
const productRouter = express.Router();
import {getAllProducts,getProductById} from "../controllers/productController.js";
productRouter.get("/getAllProducts",getAllProducts);
productRouter.get("/:id",getProductById)
export default productRouter;