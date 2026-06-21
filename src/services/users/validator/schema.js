import Joi from "joi";

const registerUserSchema = Joi.object({
  name: Joi.string().max(100).required(),
  email: Joi.string().email().max(255).required(),
  password: Joi.string().min(8).required(),
  role: Joi.string().valid("user", "employer").default("user"),
});

export { registerUserSchema };
