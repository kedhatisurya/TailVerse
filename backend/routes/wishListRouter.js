import express from "express";
import { getWishList, addToWishList, removeFromWishList } from "../controllers/wishListController.js";
const wishListrouter=express.Router();
wishListrouter.get('/getWishList',getWishList);
wishListrouter.post('/addToWishList',addToWishList);
wishListrouter.post('/removeFromWishList',removeFromWishList);
export default wishListrouter;