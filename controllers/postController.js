const Post    = require('../models/Post');
const User    = require('../models/User');
const Comment = require('../models/Comment');
const mongoose = require('mongoose');

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// POST /api/posts
const createPost = async (req, res) => {
  try {
    const { title, content, author, tags } = req.body;

    if (!title || !content || !author) {
      return res.status(400).json({ success: false, message: 'title, content, and author are required' });
    }

    if (!isValidId(author)) {
      return res.status(400).json({ success: false, message: 'Invalid author ID format' });
    }

    const userExists = await User.findById(author);
    if (!userExists) {
      return res.status(404).json({ success: false, message: 'Author (user) not found' });
    }

    const post = new Post({ title, content, author, tags });
    const saved = await post.save();

    res.status(201).json({ success: true, message: 'Post created successfully', data: saved });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/posts
const getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate('author', 'username email');
    res.status(200).json({ success: true, count: posts.length, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/posts/tag/:tag  — must be defined BEFORE /:id in routes
const getPostsByTag = async (req, res) => {
  try {
    const { tag } = req.params;
    const posts = await Post.find({ tags: tag }).populate('author', 'username email');

    if (posts.length === 0) {
      return res.status(404).json({ success: false, message: `No posts found with tag: ${tag}` });
    }

    res.status(200).json({ success: true, count: posts.length, data: posts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// GET /api/posts/:id
const getPostById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID format' });
    }

    const post = await Post.findById(id).populate('author', 'username email');
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const comments = await Comment.find({ post: id }).populate('user', 'username email');

    res.status(200).json({ success: true, data: { post, comments } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// PUT /api/posts/:id
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID format' });
    }

    const { title, content, tags } = req.body;

    const post = await Post.findByIdAndUpdate(
      id,
      { title, content, tags },
      { new: true, runValidators: true }
    );

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    res.status(200).json({ success: true, message: 'Post updated', data: post });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

// DELETE /api/posts/:id  — also deletes all related comments
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ success: false, message: 'Invalid post ID format' });
    }

    const post = await Post.findByIdAndDelete(id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    // Cascade delete all comments for this post
    await Comment.deleteMany({ post: id });

    res.status(200).json({ success: true, message: 'Post and all its comments deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
};

module.exports = { createPost, getAllPosts, getPostsByTag, getPostById, updatePost, deletePost };
