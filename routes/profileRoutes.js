// skillbridge-backend/routes/profileRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { getProfile, createOrUpdateProfile } from '../controllers/profileController.js';

// POST (Create or Update) is protected. 
router.route('/').post(protect, createOrUpdateProfile);

// GET profile by User ID (viewing a tutor/learner profile)
router.route('/:userId').get(getProfile);

export default router;