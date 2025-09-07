import axios from "axios";
import Teamspace from "../models/Teamspace.js";
import { getAllDocsWithContent } from "../services/googleDocs.js";
import { oauth2Client } from "../utils/oauth2Client.js";
import { splitDocsIntoChunks } from "../utils/textSplitter.js";
import { createIndex } from "../config/pineconeConfig.js";
import getEmbeddingFromGemini from "../utils/googleEmbedding.js";
import { upsertChunksIntoPineconeIndex } from "../utils/pineconeUtils.js";

// const getAccessToken = async (refreshToken) => {
//   const res = await axios.post("https://oauth2.googleapis.com/token", {
//     client_id: oauth2Client.client_id,
//     client_secret: oauth2Client.client_secret,
//     refresh_token: refreshToken,
//     grant_type: "refresh_token",
//   });
//   return res.data.access_token;
// };

export const fetchAndSaveDocs = async (req, res) => {
  try {
<<<<<<< HEAD
    const { code, state } = req.body;
=======
    console.log("adding to google docs");

    const { code, state } = req.body;
    // console.log(code, state);
    // res.json({ code, state });
    // return;
>>>>>>> a5584fdbc28f8d9915b3b2c170c753f48e6e820e
    const teamspaceId = state;
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      {
        code,
        client_id: oauth2Client.client_id,
        client_secret: oauth2Client.client_secret,
        redirect_uri: oauth2Client.redirect_uri,
        grant_type: "authorization_code",
      }
    );
    const { access_token, refresh_token } = tokenResponse.data;
    const teamspace = await Teamspace.findById(teamspaceId);
    if (!teamspace) {
      return res.status(404).json({
        status: "fail",
        message: "Teamspace not found",
      });
    }

    teamspace.google.refreshToken = refresh_token;
    await teamspace.save();

    const pineconeIndexName = teamspace._id;
    await createIndex(pineconeIndexName);
    const docsArray = await getAllDocsWithContent(access_token);

    const chunks = splitDocsIntoChunks(docsArray);

    const embeddedChunks = [];

    for (let i = 0; i < chunks.length; i++) {
      const embedding = await getEmbeddingFromGemini(chunks[i].text);
      embeddedChunks.push({
        id: `${pineconeIndexName}-chunk-${i}`,
        values: embedding,
        metadata: {
          originalFileId: chunks[i].id,
          chunkIndex: i,
          text: chunks[i].text,
        },
      });
    }

    await upsertChunksIntoPineconeIndex(pineconeIndexName, embeddedChunks);

    return res.status(200).json({
      status: "success",
      message: "Documents fetched and saved successfully",
    });
  } catch (error) {
    console.error("Error in fetchAndSaveDocs:", error);
    return res.status(500).json({
      status: "error",
      message: "Failed to fetch and save documents",
      error: error.message,
    });
  }
};
