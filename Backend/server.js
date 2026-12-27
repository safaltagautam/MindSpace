import "dotenv/config";
import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import { corsMiddleware } from "./src/middleware/corsMiddleware.js";
import { logger } from "./src/middleware/logger.js";
import { notfound } from "./src/middleware/notfound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDB.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import authRoutes from "./src/routes/authRoutes.js";
import habitsRoutes from "./src/routes/habitsRoutes.js";
import journalRoutes from "./src/routes/journalRoutes.js";
import goalsRoutes from "./src/routes/goalsRoutes.js";
import waterRoutes from "./src/routes/waterRoutes.js";
import statsRoutes from "./src/routes/statsRoutes.js";
import quotesRoutes from "./src/routes/quotesRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import savedQuotesRoutes from "./src/routes/savedQuotesRoutes.js";
import promptsRoutes from "./src/routes/promptsRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;


app.use(corsMiddleware);
app.use(express.json());
app.use(cookieParser());
app.use(logger);

// Profile pictures are public, so they are served as static files (cached 7 days).
// Journal images are private and are NOT served here: they go through
// GET /api/journal/:id/image, which checks the owner.
app.use(
  "/uploads/avatars",
  express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" }),
);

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
    version: "v0.5.0 (Sprint 5)",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/habits", habitsRoutes);
app.use("/api/journal", journalRoutes);
app.use("/api/goals", goalsRoutes);
app.use("/api/water", waterRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/quotes", quotesRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/saved-quotes", savedQuotesRoutes);
app.use("/api/prompts", promptsRoutes);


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
