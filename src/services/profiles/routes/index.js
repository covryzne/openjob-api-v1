import { Router } from "express";
import profileController from "../controllers/profile-controller.js";
import authMiddleware from "../../../middlewares/auth.js";

const router = Router();

// semua protected — profile hanya untuk user yang login
router.get("/", authMiddleware, profileController.getProfile);
router.get(
  "/applications",
  authMiddleware,
  profileController.getProfileApplications,
);
router.get("/bookmarks", authMiddleware, profileController.getProfileBookmarks);

export default router;
