import Joi from "joi";

const createCategorySchema = Joi.object({
  name: Joi.string().max(100).required(),
});

const updateCategorySchema = Joi.object({
  name: Joi.string().max(100).required(),
});

export { createCategorySchema, updateCategorySchema };
