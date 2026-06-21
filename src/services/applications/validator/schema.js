import Joi from "joi";

const createApplicationSchema = Joi.object({
  job_id: Joi.string().uuid().required(),
  user_id: Joi.string().uuid().optional(), // allow tapi diabaikan di controller
  status: Joi.string().valid("pending", "accepted", "rejected").optional(), // allow tapi diabaikan
  cover_letter: Joi.string().allow("", null).optional(),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string().valid("pending", "accepted", "rejected").required(),
});

export { createApplicationSchema, updateApplicationSchema };
