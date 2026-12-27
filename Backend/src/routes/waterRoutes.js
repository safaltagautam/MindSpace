import { Router } from "express";
import {
  getWaterLogs,
  getWaterLogById,
  createWaterLog,
  updateWaterLogById,
  deleteWaterLog,
} from "../controllers/waterController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("user"));

router.get("/", getWaterLogs);
router.get("/:id", getWaterLogById);
router.post("/", createWaterLog);
router.put("/:id", updateWaterLogById);
router.delete("/:id", deleteWaterLog);

export default router;
