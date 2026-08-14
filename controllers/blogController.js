const Blog = require("../models/Blog");

// Create Blog Post
const createBlog = async (req, res) => {
  try {
    const { title, content, authorName, category } = req.body;

    if (!title || !content || !authorName || !category) {
      return res.status(400).json({
        success: false,
        message: "Title, content, author name and category are required"
      });
    }

    const blog = await Blog.create({
      title,
      content,
      authorName,
      category
    });

    res.status(201).json({
      success: true,
      message: "Blog post created successfully",
      data: blog
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create blog post",
      error: error.message
    });
  }
};

// Get All Blog Posts
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdDate: -1 });

    res.status(200).json({
      success: true,
      count: blogs.length,
      data: blogs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch blog posts",
      error: error.message
    });
  }
};

// Get Single Blog Post
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found"
      });
    }

    res.status(200).json({
      success: true,
      data: blog
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid blog post ID"
    });
  }
};

// Update Blog Post
const updateBlog = async (req, res) => {
  try {
    const { title, content, authorName, category } = req.body;

    const blog = await Blog.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
        authorName,
        category
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post updated successfully",
      data: blog
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid blog post ID or data",
      error: error.message
    });
  }
};

// Delete Blog Post
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post deleted successfully"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid blog post ID"
    });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog
};