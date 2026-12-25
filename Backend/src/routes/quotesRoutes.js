import { Router } from "express";
import {
  getQuoteOfTheDay,
  getQuotes,
  getQuoteById,
  createQuote,
  updateQuoteById,
  deleteQuote,
} from "../controllers/quotesController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/today", requireRole("user"), getQuoteOfTheDay);
router.get("/", getQuotes);
router.get("/:id", getQuoteById);

router.post("/", requireRole("admin"), createQuote);
router.put("/:id", requireRole("admin"), updateQuoteById);
router.delete("/:id", requireRole("admin"), deleteQuote);

export default router;
