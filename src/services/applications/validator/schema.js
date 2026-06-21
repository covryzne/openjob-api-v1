import Joi from "joi";

const createApplicationSchema = Joi.object({
  job_id: Joi.string().uuid().required(),
  cover_letter: Joi.string().optional(),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid("pending", "accepted", "rejected").required(),
});

export { createApplicationSchema, updateApplicationSchema };
