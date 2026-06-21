import { Router } from "express";
import categoryController from "../controllers/category-controller.js";
import validate from "../../../middlewares/validate.js";
import authMiddleware from "../../../middlewares/auth.js";
import {
  createCategorySchema,
  updateCategorySchema,
} from "../validator/schema.js";

const router = Router();

// PUBLIC
router.get("/", categoryController.getAllCategories);
router.get("/:id", categoryController.getCategoryById);

// PROTECTED
router.post(
  "/",
  authMiddleware,
  validate(createCategorySchema),
  categoryController.createCategory,
);
router.put(
  "/:id",
  authMiddleware,
  validate(updateCategorySchema),
  categoryController.updateCategory,
);
router.delete("/:id", authMiddleware, categoryController.deleteCategory);

export default router;
