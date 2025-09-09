import dotenv from "dotenv";

dotenv.config();

export const oauth2Client = {
  client_id: process.env.GOOGLE_OAUTH_CLIENT_ID,
  client_secret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
  const redirectUri = process.env.NODE_ENV === "production" ? "https://hive-ecru.vercel.app" : "http://localhost:5173";
};
