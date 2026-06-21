import { Router } from "express";
import applicationController from "../controllers/application-controller.js";
import validate from "../../../middlewares/validate.js";
import authMiddleware from "../../../middlewares/auth.js";
import {
  createApplicationSchema,
  updateApplicationSchema,
} from "../validator/schema.js";

const router = Router();

// semua protected
router.post(
  "/",
  authMiddleware,
  validate(createApplicationSchema),
  applicationController.createApplication,
);
router.get("/", authMiddleware, applicationController.getAllApplications);
router.get(
  "/user/:userId",
  authMiddleware,
  applicationController.getApplicationsByUser,
);
router.get(
  "/job/:jobId",
  authMiddleware,
  applicationController.getApplicationsByJob,
);
router.get("/:id", authMiddleware, applicationController.getApplicationById);
router.put(
  "/:id",
  authMiddleware,
  validate(updateApplicationSchema),
  applicationController.updateApplicationStatus,
);
router.delete("/:id", authMiddleware, applicationController.deleteApplication);

export default router;
