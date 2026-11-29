import express from "express";
import requireAuth from "../middleware/authMiddleware.js";
import {
    addCartItem,
    getCart,
    removeCartItem,
    setCartItemQuantity,
} from "../controllers/cartController.js";

const cartRouter = express.Router();

cartRouter.use(requireAuth);
cartRouter.get("/", getCart);
cartRouter.post("/items", addCartItem);
cartRouter.put("/items/:productId", setCartItemQuantity);
cartRouter.delete("/items/:productId", removeCartItem);

export default cartRouter;
