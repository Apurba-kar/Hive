import axios from "axios";
import Teamspace from "../models/Teamspace.js";
import { getAllDocsWithContent } from "../services/googleDocs.js";
import { oauth2Client } from "../utils/oauth2Client.js";

const getAccessToken = async (refreshToken) => {
  const res = await axios.post("https://oauth2.googleapis.com/token", {
    client_id: oauth2Client.client_id,
    client_secret: oauth2Client.client_secret,
    refresh_token: refreshToken,
    grant_type: "refresh_token",
  });
  return res.data.access_token;
};

export const fetchAndSaveDocs = async (req, res) => {
  // return res.status(200).json({
  //   status: "success",
  // });
  // const { code, state } = req.query;
  // const teamspaceId = state;
  // const refresh_token =
  //   "1//0gcjELDrrW3oGCgYIARAAGBASNwF-L9IrQJVqzhmy7U2FunBmTnPQuaq5mEQhn9sKmjDI4xfrKy8QvV-bNtsGyhDK9wEbprkgxaE";

  // const myTeamspace = await Teamspace.findById(teamspaceId);

  // refToken = myTeamspace.googleRefreshToken;
  // if (!refresh_token) {
  //   return res.status(400).json({ error: "Missing refresh token" });
  // }

  try {
    // const tokenResponse = await axios.post(
    //   "https://oauth2.googleapis.com/token",
    //   {
    //     code,
    //     client_id: oauth2Client.client_id,
    //     client_secret: oauth2Client.client_secret,
    //     redirect_uri: oauth2Client.redirect_uri,
    //     grant_type: "authorization_code",
    //   }
    // );
    // const { refresh_token } = tokenResponse.data;
    // if (!refresh_token) {
    //   return res.status(400).send(" No refresh token returned by Google");
    // }
    // // Save refresh token in DB
    // await Teamspace.findByIdAndUpdate(teamspaceId, {
    //   $set: {
    //     "google.refreshToken": refresh_token,
    //   },
    // });

    // Use refresh token → access token
    const accessToken = await getAccessToken(refresh_token);

    // Fetch Google Docs and their content
    const results = await getAllDocsWithContent(accessToken);
    //save these docs in pinecone
    console.log(results);

    const text = results[0].text;

    const chunks = splitIntoChunks(text);

    // const embeddedChunks = await
    // send response
    res.send("Google Docs fetched and saved successfully!");
  } catch (err) {
    console.error("Google OAuth Error:", err.message);
    res.status(500).json({ error: "Failed to refresh token" });
  }
};
