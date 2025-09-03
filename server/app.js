import express from "express";
import authRoutes from "./routes/authRoutes.js";
import cors from "cors";
const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/auth", authRoutes);
app.use("/api/add", addRoutes);
app.use("/api/input", (req, res) => {
  res.status(200).json({
    message: "got it",
  });
});

app.all("*all", (req, res) => {
  res.status(404).send("not found");
});

export default app;
