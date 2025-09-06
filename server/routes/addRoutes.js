import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
import { fetchAndSaveDocs } from "../controllers/docsController.js";
import { addNotion, callbackNotion } from "../controllers/notionController.js";

const router = express.Router();

// router.use(protectRoute);
// Google connection route ,Not using ....
// router.get("/google/:teamspaceId", (req, res) => {
//   const { teamspaceId } = req.params;

//   const url = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${
//     process.env.GOOGLE_CLIENT_ID
//   }&redirect_uri=${encodeURIComponent(
//     process.env.GOOGLE_REDIRECT_URI
//   )}&response_type=code&scope=${encodeURIComponent(
//     "https://www.googleapis.com/auth/documents.readonly https://www.googleapis.com/auth/drive.metadata.readonly"
//   )}&access_type=offline&prompt=consent&state=${teamspaceId}`;

//   res.redirect(url);
// });

router.get("/google/callback", fetchAndSaveDocs);
// router.post("/docs", fetchAndSaveDocs);

// Notion connection route
router.get("/notion/:teamspaceId", addNotion);
router.post("/notion/callback", callbackNotion);

export default router;
