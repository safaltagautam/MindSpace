import { Router } from "express";
import {
  getHabits,
  getHabitsWeek,
  getHabitById,
  createHabit,
  updateHabit,
  deleteHabit,
  logHabit,
} from "../controllers/habitsController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/", getHabits);
router.get("/week", getHabitsWeek);
router.get("/:id", getHabitById);
router.post("/", createHabit);
router.put("/:id", updateHabit);
router.delete("/:id", deleteHabit);
router.put("/:id/log", logHabit);

export default router;
