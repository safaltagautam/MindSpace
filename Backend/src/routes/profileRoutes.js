import { Router } from "express";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import { requireAuth } from "../middleware/auth.js";
import { updateAvatar, deleteAvatar } from "../controllers/profileController.js";

const router = Router();

// Both roles (user and admin) can manage their own picture.
router.use(requireAuth);

router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
