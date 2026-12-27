import { Router } from "express";
import {
  getOverview,
  getAdminWeeklyStats,
  getUsers,
  setUserStatus,
  deleteUserById,
} from "../controllers/adminController.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = Router();

router.use(requireAuth, requireRole("admin"));

router.get("/overview", getOverview);
router.get("/stats/weekly", getAdminWeeklyStats);

router.get("/users", getUsers);
router.put("/users/:id/status", setUserStatus);
router.delete("/users/:id", deleteUserById);

export default router;
