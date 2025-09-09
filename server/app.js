import express from "express";
import authRoutes from "./routes/authRoutes.js";
import addRoutes from "./routes/addRoutes.js";
import teamspaceRoutes from "./routes/teamspaceRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? ["https://hive-ecru.vercel.app", "https://hive-wt4n.onrender.com"]
        : "http://localhost:3000",
<<<<<<< HEAD
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
=======
>>>>>>> ff53e82637d6a64c8f3795ab376ddaac38105a63
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/add", addRoutes);
app.use("/api/teamspace", teamspaceRoutes);
app.use("/api/input", (req, res) => {
  res.status(200).json({
    message: "got it",
  });
});

app.all("*", (req, res) => {
  res.status(404).send("Error:404 Page Not found");
});

export default app;
