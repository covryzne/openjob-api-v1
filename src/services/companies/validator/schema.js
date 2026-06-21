import Joi from "joi";

const createCompanySchema = Joi.object({
  name: Joi.string().max(255).required(),
  location: Joi.string().max(255).required(),
  description: Joi.string().optional(),
  website: Joi.string().uri().optional(),
});

const updateCompanySchema = Joi.object({
  name: Joi.string().max(255).optional(),
  location: Joi.string().max(255).optional(),
  description: Joi.string().optional(),
  website: Joi.string().uri().optional(),
});

export { createCompanySchema, updateCompanySchema };
