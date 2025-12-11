// skillbridge-backend/routes/forumRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { createPost, getPosts, getPostDetails, addComment } from '../controllers/forumController.js';

// Post creation is protected (FR-18)
router.route('/').post(protect, createPost);

// Get all posts is public
router.route('/').get(getPosts);

// Get post details and Add comment to a specific post
router.route('/:postId').get(getPostDetails);
router.route('/:postId/comments').post(protect, addComment); // Commenting is protected

export default router;