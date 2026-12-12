import { Router } from "express";
import {
  getHabits,
  getHabitsWeek,
  getHabitById,
  createHabit,
  updateHabit,
  deleteHabit,
  logHabit,
} from "../controller/habitsController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", getHabits);
router.get("/week", getHabitsWeek); // must stay above "/:id"
router.get("/:id", getHabitById);
router.post("/", createHabit);
router.put("/:id", updateHabit);
router.delete("/:id", deleteHabit);
router.put("/:id/log", logHabit);

export default router;
