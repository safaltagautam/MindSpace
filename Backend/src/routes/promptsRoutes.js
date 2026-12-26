import { Router } from "express";
import {
  getPromptOfTheDay,
  getPrompts,
  getPromptById,
  createPrompt,
  updatePromptById,
  deletePrompt,
} from "../controllers/promptsController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

// Users only read today's prompt.
router.get("/today", requireRole("user"), getPromptOfTheDay);

// Everything else is admin management of the prompts.
router.get("/", requireRole("admin"), getPrompts);
router.get("/:id", requireRole("admin"), getPromptById);
router.post("/", requireRole("admin"), createPrompt);
router.put("/:id", requireRole("admin"), updatePromptById);
router.delete("/:id", requireRole("admin"), deletePrompt);

export default router;
