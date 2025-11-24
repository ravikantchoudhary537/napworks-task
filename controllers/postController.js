import Post from "../models/Post.js";
import logger from "../config/logger.js";

export const createPost = async (req, res) => {
  try {
    const postData = req.body;

    if (req.user._id.toString() !== postData.userId)
      return res.status(403).json({ message: "Not allowed" });

    const post = await Post.create(postData);

    logger.info(`Post Created by: ${req.user.email}`);

    res.status(201).json({ success: true, post });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};

export const getPosts = async (req, res) => {
  try {
    const { searchText, startDate, endDate, tags, page = 1 } = req.query;

    let filter = {};

    if (searchText) {
      filter.$or = [
        { postName: { $regex: searchText, $options: "i" } },
        { description: { $regex: searchText, $options: "i" } }
      ];
    }

    if (startDate || endDate) {
      filter.uploadTime = {};
      if (startDate) filter.uploadTime.$gte = new Date(startDate);
      if (endDate) filter.uploadTime.$lte = new Date(endDate);
    }

    if (tags) {
      const arr = tags.split(",");
      filter.tags = { $in: arr };
    }

    const limit = 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find(filter).skip(skip).limit(limit);

    logger.info("Fetched posts");

    res.json({ success: true, posts });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: "Server error" });
  }
};
