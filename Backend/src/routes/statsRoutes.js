import { Router } from "express";
import { getSummary, getWeeklyStats } from "../controllers/statsController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/summary", getSummary);
router.get("/weekly", getWeeklyStats);

export default router;
