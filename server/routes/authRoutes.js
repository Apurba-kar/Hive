import {
  googleAuth,
  login,
  logout,
  refreshToken,
  register,
} from "../controllers/authController.js";
import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
const router = express.Router();

router.post("/google", googleAuth);
router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);

//check if user is logged in or not
router.get("/me", protectRoute, (req, res) => {
  res.status(200).json({
    status: "success",
    user: req.user,
  });
});

router.post("/google/refresh", refreshToken);

export default router;
