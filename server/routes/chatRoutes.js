import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
import Chat from "../models/Chat.js";

const router = express.Router();

router.use(protectRoute);

router.get("/", async (req, res) => {
  const user = req.user;
  const chat = await Chat.findOne({ ownerId: user._id });
  res.status(200).json({
    status: "success",
    chat,
  });
});

router.post("/", async (req, res) => {
  const user = req.user;
  //check if chat already exists
  const chat = await Chat.findOne({ ownerId: user._id });
  if (chat) {
    return res.status(400).json({
      message: "Chat already exists",
    });
  }
  const newChat = await Chat.create({ ownerId: user._id, namespaceId });
  res.status(200).json({
    status: "success",
    chat: newChat,
  });
});

export default router;
