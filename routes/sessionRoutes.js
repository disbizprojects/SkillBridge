// skillbridge-backend/routes/sessionRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { bookSession, startSession, completeSession } from '../controllers/sessionController.js';

// Book a session (Learners/Mentors acting as learners)
router.route('/book').post(protect, bookSession);

// Session state management (FR-10)
router.route('/:id/start').put(protect, startSession);
router.route('/:id/complete').put(protect, completeSession);

export default router;