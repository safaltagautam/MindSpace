import { Router } from "express";
import {
  getGoals,
  getGoalById,
  createGoal,
  updateGoalById,
  deleteGoal,
} from "../controller/goalsController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", getGoals);
router.get("/:id", getGoalById);
router.post("/", createGoal);
router.put("/:id", updateGoalById);
router.delete("/:id", deleteGoal);

export default router;
