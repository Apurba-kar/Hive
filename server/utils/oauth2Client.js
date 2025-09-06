import dotenv from "dotenv";

dotenv.config();

export const oauth2Client = {
  client_id: process.env.GOOGLE_OAUTH_CLIENT_ID,
  client_secret: process.env.GOOGLE_OAUTH_CLIENT_SECRET,
  redirect_uri: "http://localhost:5173",
};
