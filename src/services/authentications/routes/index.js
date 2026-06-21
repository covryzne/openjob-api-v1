import { Router } from "express";
import authenticationController from "../controllers/authentication-controller.js";
import validate from "../../../middlewares/validate.js";
import { loginSchema, refreshTokenSchema } from "../validator/schema.js";

const router = Router();

// POST /authentications → login
router.post("/", validate(loginSchema), authenticationController.login);

// PUT /authentications → refresh token
router.put("/", validate(refreshTokenSchema), authenticationController.refresh);

// DELETE /authentications → logout
router.delete(
  "/",
  validate(refreshTokenSchema),
  authenticationController.logout,
);

export default router;
