import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { validate } from "../middleware/validator.js";
import { createPostSchema } from "../validators/postValidators.js";
import { createPost, getPosts } from "../controllers/postController.js";

const router = express.Router();

router.post("/", auth, validate(createPostSchema), createPost);
router.get("/", auth, getPosts);

export default router;
