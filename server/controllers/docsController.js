import axios from "axios";
import Teamspace from "../models/Teamspace.js";
import { getAllDocsWithContent } from "../services/googleDocs.js";
import { oauth2Client } from "../utils/oauth2Client.js";

export const fetchAndSaveDocs = async (req, res) => {
  const { teamspaceId } = req.body;

  const myTeamspace = await Teamspace.findById(teamspaceId);

  refToken = myTeamspace.googleRefreshToken;
  if (!refresh_token) {
    return res.status(400).json({ error: "Missing refresh token" });
  }

  try {
    const response = await axios.post("https://oauth2.googleapis.com/token", {
      client_id: oauth2Client.client_id,
      client_secret: oauth2Client.client_secret,
      refresh_token: refToken,
      grant_type: "refresh_token",
    });
    const { access_token: accessToken } = response.data;
    const results = await getAllDocsWithContent(accessToken);

    res.status(200).json({
      status: "success",
      docs: results, // Store this in pinecone
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to refresh token" });
  }
};
