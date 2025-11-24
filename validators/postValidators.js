import Joi from "joi";

export const createPostSchema = Joi.object({
  userId: Joi.string().required(),
  postName: Joi.string().required(),
  description: Joi.string().required(),
  tags: Joi.array().items(Joi.string()).optional(),
  imageUrl: Joi.string().optional()
});
