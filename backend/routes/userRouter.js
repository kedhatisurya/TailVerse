import express from "express";
import { userAuth, loginUser ,checkAuth,logoutUser} from "../controllers/userController.js";

const router = express.Router();

router.post("/signup", userAuth);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/check-auth", checkAuth);

export default router;