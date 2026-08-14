const express = require("express");

const {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
} = require("../controllers/blogController");

const router = express.Router();

// Create
router.post("/", createBlog);

// Read all
router.get("/", getAllBlogs);

// Read single
router.get("/:id", getBlogById);

// Update
router.put("/:id", updateBlog);

// Delete
router.delete("/:id", deleteBlog);

module.exports = router;