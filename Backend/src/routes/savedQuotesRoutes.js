import { Router } from "express";
import {
  getSavedQuotes,
  getSavedQuoteById,
  createSavedQuote,
  updateSavedQuote,
  deleteSavedQuote,
} from "../controllers/savedQuotesController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

// Saving quotes is a user feature, admins manage the quotes themselves.
router.use(requireAuth, requireRole("user"));

router.get("/", getSavedQuotes);
router.get("/:id", getSavedQuoteById);
router.post("/", createSavedQuote);
router.put("/:id", updateSavedQuote);
router.delete("/:id", deleteSavedQuote);

export default router;
