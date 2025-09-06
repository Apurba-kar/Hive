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
  const chat = await Chat.findOne({ ownerId: user._id });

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

  const { query, tools = ["docs"], teamspaceId } = req.body;

  console.log("query", query);
  // const query = "what is ai significance in 2025 in education?";
  console.log("teamspaceId", teamspaceId);

  // if (!query) {
  //   return res.status(400).json({
  //     message: "Query is required",
  //   });
  // }

  if (tools[0] == "all") {
    // get response from all tools
  } else if (tools[0] == "docs") {
    // get res from google docs
    // connect n8n
    console.log("tools is docs");

    // const res = await axios.post(
    //   "https://wizardscin.app.n8n.cloud/webhook-test/hive/chat",
    //   {
    //     query,
    //     index: teamspaceId,
    //     namespace: "docs",
    //   }
    // );

    const contextArr = await queryPinecone(query, teamspaceId);
    // console.log(res);
    const answer = await getUserAnswerFromGemini(query, contextArr);
    console.log("answer, ", answer);

    //save the answer in db
    await Chat.findOneAndUpdate(
      { ownerId: user._id },
      {
        $push: {
          messages: [
            { role: "user", text: query },
            { role: "ai", text: answer },
          ],
        },
      }
    );
  }
  res.status(200).json({
    /*******  271b94b4-2407-4e23-a153-c3ed138588fe  *******/
    status: "success",
    // answer,
  });
});

export default router;
