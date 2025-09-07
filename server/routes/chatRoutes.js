import express from "express";
import { protectRoute } from "../middlewares/authMiddlewares.js";
import Chat from "../models/Chat.js";
import axios from "axios";
import { queryPinecone } from "../utils/pineconeUtils.js";
import getUserAnswerFromGemini from "../utils/getUserAnswerFromGemini.js";
const router = express.Router();

router.use(protectRoute);

router.get("/", async (req, res) => {
  const user = req.user;

  const chat = await Chat.findOne({
    ownerId: user._id,
    teamspaceId: req.query?.teamspaceId,
  });

  console.log(chat);

  res.status(200).json({
    status: "success",
    chat,
  });
});

router.post("/message", async (req, res) => {
  const user = req.user;
  //check if chat already exists
  // const chat = await Chat.findOne({ ownerId: user._id });

  // if (chat) {
  //   return res.status(400).json({
  //     message: "Chat already exists",
  //   });
  // }

  const { query, tool = "all", teamspaceId } = req.body;

  console.log("query", query);
  // const query = "what is ai significance in 2025 in education?";
  console.log("teamspaceId", teamspaceId);

  if (!query) {
    return res.status(400).json({
      message: "Query is required",
    });
  }

  let contextArr = [];
  if (tool == "all") {
    contextArr = await queryPinecone(query, teamspaceId, "/");
  } else if (tool == "docs") {
    contextArr = await queryPinecone(query, teamspaceId, "docs");
  } else if (tool == "notion") {
    contextArr = await queryPinecone(query, teamspaceId, "notion");
  }
  // console.log(res);
  if (!contextArr.length) {
    await Chat.findOneAndUpdate(
      { ownerId: user._id, teamspaceId },
      {
        $push: {
          messages: [
            { role: "user", text: query },
            { role: "ai", text: "No context found" },
          ],
        },
      }
    );
    return res.status(200).json({
      message: "No context found",
    });
  }

  const answer = await getUserAnswerFromGemini(query, contextArr, tool);
  console.log("answer, ", answer);

  //save the answer in db
  await Chat.findOneAndUpdate(
    { ownerId: user._id, teamspaceId },
    {
      $push: {
        messages: [
          { role: "user", text: query },
          { role: "ai", text: answer },
        ],
      },
    }
  );

  res.status(200).json({
    /*******  271b94b4-2407-4e23-a153-c3ed138588fe  *******/
    status: "success",
    // answer,
  });
});

export default router;
