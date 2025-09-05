import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
import { fetchAndSaveDocs } from "../controllers/docsController.js";
import { addNotion, callbackNotion } from "../controllers/notionController.js";

const router = express.Router();

router.post("/docs", protectRoute, fetchAndSaveDocs);
router.get("/notion/:teamspaceId", protectRoute, addNotion);
router.post("/notion/callback", protectRoute, callbackNotion);

export default router;
