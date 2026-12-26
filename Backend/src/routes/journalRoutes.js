import { Router } from "express";
import {
  getEntries,
  getEntryById,
  createEntry,
  updateEntryById,
  deleteEntry,
  uploadEntryImage,
  deleteEntryImage,
  getEntryImage,
} from "../controllers/journalController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";
import { uploadJournalImage } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/", getEntries);
router.get("/:id", getEntryById);
router.post("/", createEntry);
router.put("/:id", updateEntryById);
router.delete("/:id", deleteEntry);

// Optional image on an entry (Sprint 5 file upload).
router.get("/:id/image", getEntryImage);
router.put("/:id/image", uploadJournalImage, checkFileSignature, uploadEntryImage);
router.delete("/:id/image", deleteEntryImage);

export default router;
