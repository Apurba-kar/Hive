import express from "express";
import fetch from "node-fetch";
import Teamspace from "../models/Teamspace.js";
import { getAllPagesAndTexts } from "../services/notion.js";
import getResFromGemini from "../services/getResFromGemini.js";
import getEmbeddingFromGemini from "../utils/googleEmbedding.js";
import { splitDocsIntoChunks } from "../utils/textSplitter.js";
import { upsertChunksIntoPineconeIndex } from "../utils/pineconeUtils.js";

const router = express.Router();

const NOTION_CLIENT_ID = process.env.NOTION_OAUTH_CLIENT_ID;
const NOTION_CLIENT_SECRET = process.env.NOTION_OAUTH_CLIENT_SECRET;
const REDIRECT_URI = process.env.NOTION_REDIRECT_URI;

// console.log(NOTION_CLIENT_ID);
// console.log(NOTION_CLIENT_SECRET);
// console.log(REDIRECT_URI);

// // STEP 1: Redirect user to Notion
// export const addNotion = async (req, res) => {
//   const { teamspaceId } = req.params;

//   const url = `https://api.notion.com/v1/oauth/authorize?client_id=${NOTION_CLIENT_ID}&response_type=code&owner=user&redirect_uri=${encodeURIComponent(
//     REDIRECT_URI
//   )}&state=${teamspaceId}`;

//   res.redirect(url);
// };

// STEP 2: Callback (Notion sends back ?code=...)
export const callbackNotion = async (req, res) => {
  const { code, state } = req.query;
  const teamspaceId = state; // we passed it in state parameter

  if (!code || !teamspaceId) {
    return res.status(400).send("Missing code or teamspaceId.");
  }

  try {
    const responseOne = await fetch("https://api.notion.com/v1/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " +
          Buffer.from(`${NOTION_CLIENT_ID}:${NOTION_CLIENT_SECRET}`).toString(
            "base64"
          ),
      },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code,
        redirect_uri: REDIRECT_URI,
      }),
    });

    const data = await responseOne.json();

    // if (data.error) {
    //   console.error("Notion OAuth error:", data);
    //   return res.status(400).send("OAuth failed: " + data.error_description);
    // }

    // Update Teamspace with Notion credentials
    await Teamspace.findByIdAndUpdate(teamspaceId, {
      $set: {
        "notion.refreshToken": data.refresh_token,
        "notion.workspaceId": data.workspace_id || "",
        "notion.botId": data.bot_id || "",
      },
    });

    console.log("refreshtoken", data.refresh_token);
    console.log("Notion Client ID", NOTION_CLIENT_ID);
    console.log("Notion Client SERCET", NOTION_CLIENT_SECRET);

    // use refresh token to get access token
    const responseTwo = await fetch("https://api.notion.com/v1/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "Basic " +
          Buffer.from(NOTION_CLIENT_ID + ":" + NOTION_CLIENT_SECRET).toString(
            "base64"
          ),
      },
      body: JSON.stringify({
        grant_type: "refresh_token",
        refresh_token: data.refresh_token,
      }),
    });

    const newTokens = await responseTwo.json();
    console.log("newTokens", newTokens);

    // Fetch Notion pages and their content
    const results = await getAllPagesAndTexts(newTokens.access_token);

    console.log(results);
    const chunks = splitDocsIntoChunks(results);

    const embeddedChunks = [];

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await getEmbeddingFromGemini(chunks[i].text);
      embeddedChunks.push({
        id: `${teamspaceId}-chunk-${i}`,
        values: embedding,
        metadata: {
          originalFileId: chunks[i].id,
          chunkIndex: i,
          text: chunks[i].text,
        },
      });
    }
    await upsertChunksIntoPineconeIndex(teamspaceId, embeddedChunks, "notion");
    res.json({
      message: ` Notion connected successfully to Teamspace ${teamspaceId}!`,
    });
  } catch (err) {
    console.error("Error during Notion OAuth:", err);
    res.status(500).send("Server error during Notion OAuth.");
  }
};

export default router;
