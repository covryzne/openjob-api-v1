import { Router } from "express";
import jobController from "../controllers/job-controller.js";
import validate from "../../../middlewares/validate.js";
import authMiddleware from "../../../middlewares/auth.js";
import { createJobSchema, updateJobSchema } from "../validator/schema.js";
import { jobBookmarkRouter } from "../../bookmarks/routes/index.js";

const router = Router();

// PUBLIC
router.get("/", jobController.getAllJobs);
router.get("/company/:companyId", jobController.getJobsByCompany);
router.get("/category/:categoryId", jobController.getJobsByCategory);
router.get("/:id", jobController.getJobById);

// PROTECTED
router.post(
  "/",
  authMiddleware,
  validate(createJobSchema),
  jobController.createJob,
);
router.put(
  "/:id",
  authMiddleware,
  validate(updateJobSchema),
  jobController.updateJob,
);
router.delete("/:id", authMiddleware, jobController.deleteJob);

// NESTED — bookmark di bawah job
router.use("/:jobId/bookmark", jobBookmarkRouter);

export default router;
