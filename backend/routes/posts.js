const express = require('express');
const { body } = require('express-validator');
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/postController');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Validation rules for post creation/update
const postValidation = [
  body('title', 'Title is required').notEmpty().trim(),
  body('content', 'Content is required').notEmpty()
];

// @route   GET /posts
// @access  Public
router.get('/', getAllPosts);

// @route   GET /posts/:id
// @access  Public
router.get('/:id', getPostById);

// @route   POST /posts
// @access  Private
router.post('/', protect, postValidation, createPost);

// @route   PUT /posts/:id
// @access  Private (Owner only)
router.put('/:id', protect, postValidation, updatePost);

// @route   DELETE /posts/:id
// @access  Private (Owner only)
router.delete('/:id', protect, deletePost);

module.exports = router;
