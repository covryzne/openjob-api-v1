import { Router } from "express";
import userController from "../controllers/user-controller.js";
import validate from "../../../middlewares/validate.js";
import { registerUserSchema } from "../validator/schema.js";

const router = Router();

router.post("/", validate(registerUserSchema), userController.register);
router.get("/:id", userController.getUserById);

export default router;
