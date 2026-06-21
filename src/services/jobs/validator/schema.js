import Joi from "joi";

const createJobSchema = Joi.object({
  company_id: Joi.string().uuid().required(),
  category_id: Joi.string().uuid().required(),
  title: Joi.string().max(255).required(),
  description: Joi.string().optional(),
  job_type: Joi.string()
    .valid("full-time", "part-time", "contract", "internship")
    .optional(),
  experience_level: Joi.string().valid("junior", "mid", "senior").optional(),
  location_type: Joi.string().valid("remote", "onsite", "hybrid").optional(),
  location_city: Joi.string().max(100).optional(),
  salary_min: Joi.number().integer().optional(),
  salary_max: Joi.number().integer().optional(),
  is_salary_visible: Joi.boolean().optional(),
  status: Joi.string().valid("open", "closed").optional(),
});

const updateJobSchema = Joi.object({
  company_id: Joi.string().uuid().optional(),
  category_id: Joi.string().uuid().optional(),
  title: Joi.string().max(255).optional(),
  description: Joi.string().optional(),
  job_type: Joi.string()
    .valid("full-time", "part-time", "contract", "internship")
    .optional(),
  experience_level: Joi.string().valid("junior", "mid", "senior").optional(),
  location_type: Joi.string().valid("remote", "onsite", "hybrid").optional(),
  location_city: Joi.string().max(100).optional(),
  salary_min: Joi.number().integer().optional(),
  salary_max: Joi.number().integer().optional(),
  is_salary_visible: Joi.boolean().optional(),
  status: Joi.string().valid("open", "closed").optional(),
});

export { createJobSchema, updateJobSchema };
