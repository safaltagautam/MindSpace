import { Router } from "express";
import {
  getEntries,
  getEntryById,
  createEntry,
  updateEntryById,
  deleteEntry,
} from "../controllers/journalController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/", getEntries);
router.get("/:id", getEntryById);
router.post("/", createEntry);
router.put("/:id", updateEntryById);
router.delete("/:id", deleteEntry);

export default router;
