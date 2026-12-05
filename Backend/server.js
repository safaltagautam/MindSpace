import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notfound } from "./src/middleware/notfound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDB.js";
import authRoutes from "./src/routes/authRoutes.js";
import habitsRoutes from "./src/routes/habitsRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.get("/", (req, res) => {
  res.send("MindSpace backend says hello to you!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "The server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "MindSpace",
    tagline: "Journal · Habits · Wellbeing",
    version: "v0.1.0 (Sprint 1)",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitsRoutes);

// these two must stay LAST so every route above is checked first
app.use(notfound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`MindSpace server started at ${PORT}`);
    });
  } catch (error) {
    console.error("could not start the server:", error.message);
    process.exit(1);
  }
}
start();
