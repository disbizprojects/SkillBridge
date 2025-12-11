// skillbridge-backend/routes/gamificationRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { getUserAnalytics, getLeaderboard } from '../controllers/gamificationController.js';

// Analytics Dashboard (FR-17)
router.route('/analytics').get(protect, getUserAnalytics);

// Leaderboard (FR-19) - Publicly viewable
router.route('/leaderboard').get(getLeaderboard);

export default router;