import { Router } from "express";
import {
  getHabits,
  getHabitById,
  createHabit,
  updateHabit,
  deleteHabit,
} from "../controller/habitsController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth);

router.get("/", getHabits);
router.get("/:id", getHabitById);
router.post("/", createHabit);
router.put("/:id", updateHabit);
router.delete("/:id", deleteHabit);

export default router;
