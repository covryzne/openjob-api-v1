import { Router } from "express";
import companyController from "../controllers/company-controller.js";
import validate from "../../../middlewares/validate.js";
import authMiddleware from "../../../middlewares/auth.js";
import {
  createCompanySchema,
  updateCompanySchema,
} from "../validator/schema.js";

const router = Router();

// PUBLIC
router.get("/", companyController.getAllCompanies);
router.get("/:id", companyController.getCompanyById);

// PROTECTED
router.post(
  "/",
  authMiddleware,
  validate(createCompanySchema),
  companyController.createCompany,
);
router.put(
  "/:id",
  authMiddleware,
  validate(updateCompanySchema),
  companyController.updateCompany,
);
router.delete("/:id", authMiddleware, companyController.deleteCompany);

export default router;
