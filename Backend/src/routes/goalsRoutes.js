import { Router } from "express";
import {
  getGoals,
  getGoalById,
  createGoal,
  updateGoalById,
  deleteGoal,
} from "../controllers/goalsController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/", getGoals);
router.get("/:id", getGoalById);
router.post("/", createGoal);
router.put("/:id", updateGoalById);
router.delete("/:id", deleteGoal);

export default router;
