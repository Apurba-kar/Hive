import axios from "axios";
import dotenv from "dotenv";
import User from "../models/User.js";
import { getAllDocsWithContent } from "../services/googleDocs.js";

dotenv.config();

const oauth2Client = {
  client_id: process.env.GOOGLE_OAUTH_CLIENT_ID,
  client_secret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
  redirect_uri: "http://localhost:5173",
};

export const googleAuth = async (req, res) => {
  try {
    const { code } = req.body;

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

    const { access_token, refresh_token, expires_in } = tokenResponse.data;

    // console.log(refresh_token);

    const userInfoResponse = await axios.get(
      "https://www.googleapis.com/oauth2/v2/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    const { email, name: username, picture } = userInfoResponse.data;

    const user = {
      email,
      username,
      password: "beehive",
      picture,
      googleRefreshToken: refresh_token,
    };

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      existingUser.googleRefreshToken = refresh_token;
      await existingUser.save();
    } else {
      const newUser = new User(user);
      await newUser.save();
    }

    res.json({
      access_token,
      refresh_token,
      expires_in, // seconds
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Failed to authenticate" });
  }
};

export const refreshToken = async (req, res) => {
  try {
    const { refresh_token } = req.body;

    if (!refresh_token) {
      return res.status(400).json({ error: "Missing refresh token" });
    }

    const response = await axios.post("https://oauth2.googleapis.com/token", {
      client_id: oauth2Client.client_id,
      client_secret: oauth2Client.client_secret,
      refresh_token,
      grant_type: "refresh_token",
    });
    const { access_token: accessToken } = response.data;
    const results = await getAllDocsWithContent(accessToken);

    res.status(200).json({
      status: "success",
      docs: results,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to refresh token" });
  }
};
