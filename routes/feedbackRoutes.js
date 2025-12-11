// skillbridge-backend/routes/feedbackRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { addFeedback } from '../controllers/feedbackController.js';

// Post-Session Rating (FR-15)
router.route('/:sessionId').post(protect, addFeedback);

export default router;