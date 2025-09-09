import axios from "axios";
import dotenv from "dotenv";
import User from "../models/User.js";
import Teamspace from "../models/Teamspace.js";
import jwt from "jsonwebtoken";
import { oauth2Client } from "../utils/oauth2Client.js";
import Chat from "../models/Chat.js";
import { getAllDocsWithContent } from "../services/googleDocs.js";
// import Teamspace from "../models/Teamspace.js";
import { splitDocsIntoChunks } from "../utils/textSplitter.js";
import { createIndex } from "../config/pineconeConfig.js";
import getEmbeddingFromGemini from "../utils/googleEmbedding.js";
import { upsertChunksIntoPineconeIndex } from "../utils/pineconeUtils.js";
dotenv.config();

export const googleAuth = async (req, res) => {
  try {
    const { code } = req.body;
    console.log(code);
    console.log(oauth2Client);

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
      passwordConfirm: "beehive",
      picture,
      googleRefreshToken: refresh_token,
    };

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("user exists");
      existingUser.googleRefreshToken = refresh_token;
      // await User.craete(existingUser);
      await User.findOneAndUpdate(
        { email },
        {
          $set: { googleRefreshToken: refresh_token },
        }
      );
      const token = jwt.sign(
        { userId: existingUser._id },
        process.env.JWT_SECRET,
        {
          expiresIn: process.env.JWT_EXPIRES_IN,
        }
      );
      res.cookie("jwt", token, {
        expires: new Date(
          Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,
        sameSite: "none",
        secure: true,
        domain:
          process.env.NODE_ENV === "production" ? ".onrender.com" : undefined,
      });
    } else {
      const newUser = await User.create(user);
      const defaultTeamspace = await Teamspace.create({
        name: `${newUser.username}'s Teamspace`,
        members: [],
        owner: newUser._id,
        google: { refreshToken: refresh_token },
      });

      const newChat = await Chat.create({
        ownerId: newUser._id,
        teamspaceId: defaultTeamspace._id,
        messages: [],
      });

      const pineconeIndexName = defaultTeamspace._id;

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

      const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
      });
      res.cookie("jwt", token, {
        expires: new Date(
          Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
        ),
        httpOnly: true,
        sameSite: "none",
        secure: true,
        domain:
          process.env.NODE_ENV === "production" ? ".onrender.com" : undefined,
      });
    }

    res.json({
      access_token,
      refresh_token,
      expires_in,
    });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "Failed to authenticate" });
  }
};

// NOT Working

// export const refreshToken = async (req, res) => {
//   try {
//     const { refresh_token } = req.body;

//     if (!refresh_token) {
//       return res.status(400).json({ error: "Missing refresh token" });
//     }

//     const response = await axios.post("https://oauth2.googleapis.com/token", {
//       client_id: oauth2Client.client_id,
//       client_secret: oauth2Client.client_secret,
//       refresh_token,
//       grant_type: "refresh_token",
//     });
//     const { access_token: accessToken } = response.data;
//     const results = await getAllDocsWithContent(accessToken);

//     res.status(200).json({
//       status: "success",
//       docs: results,
//     });
//   } catch (err) {
//     res.status(500).json({ error: "Failed to refresh token" });
//   }
// };

export const register = async (req, res) => {
  const {
    email,
    password,
    passwordConfirm,
    username,
    picture = null,
  } = req.body;
  try {
    if (!email || !password || !passwordConfirm || !username) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    console.log("registering new user...");

    const newUser = await User.create({
      email,
      password,
      passwordConfirm,
      username,
      picture,
    });
    console.log("registering new user...");
    console.log("creating new Teamspace for new user...");

    // create a default teamspace for the user
    const defaultTeamspace = {
      name: `${username}'s Teamspace`,
      members: [],
      owner: newUser._id,
    };
    const newTeamspace = await Teamspace.create(defaultTeamspace);
    const newChat = await Chat.create({
      ownerId: newUser._id,
      teamspaceId: defaultTeamspace._id,
      messages: [],
    });

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    // console.log(token);
    res.cookie("jwt", token, {
      expires: new Date(
        Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      sameSite: "none",
      secure: true,
      domain:
        process.env.NODE_ENV === "production" ? ".onrender.com" : undefined,
    });
    res.status(201).json({
      status: "success",
      user: newUser,
      teamspace: newTeamspace,
      chat: newChat,
    });
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    //1) check if email and password exist
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password" });
    }
    //2) check if user exists && password is correct
    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(401).json({ message: "Invalid email or password" });
    const isPasswordCorrect = await user.matchPassword(password);
    if (!isPasswordCorrect)
      return res.status(401).json({ message: "Invalid email or password" });
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });
    res.cookie("jwt", token, {
      expires: new Date(
        Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,
      sameSite: "none",
      secure: true,
      domain:
        process.env.NODE_ENV === "production" ? ".onrender.com" : undefined,
    });

    //3) if everything is ok, send token to client
    res.status(200).json({
      status: "success",
      user,
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const logout = (req, res) => {
  res.clearCookie("jwt");
  /* res.cookie("jwt", "loggedout", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
    sameSite: "none",
    secure: process.env.NODE_ENV === "production",
  });*/
  res.status(200).json({
    status: "success",
    message: "User logged out successfully",
  });
};
