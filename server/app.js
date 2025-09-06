import express from "express";
import authRoutes from "./routes/authRoutes.js";
import addRoutes from "./routes/addRoutes.js";
import teamspace from "./routes/teamspaceRoutes.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authRoutes);
// app.use("/api/add", addRoutes);
// app.use("/api/teamspace", teamspace);
app.use("/api/input", (req, res) => {
  res.status(200).json({
    message: "got it",
  });
});

app.all("*all", (req, res) => {
  res.status(404).send("Error:404 Page Not found");
});

export default app;
