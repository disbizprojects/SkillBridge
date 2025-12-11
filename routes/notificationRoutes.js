// skillbridge-backend/routes/notificationRoutes.js

import express from 'express';
const router = express.Router();
import { protect, role } from '../middleware/authMiddleware.js';
import { getNotifications, markAsRead, sendTestNotification } from '../controllers/notificationController.js';

// Get all notifications (FR-9)
router.route('/').get(protect, getNotifications);

// Mark as read (FR-9)
router.route('/:id/read').put(protect, markAsRead);

// Test/Admin Send Route
router.route('/test').post(protect, role(['Admin']), sendTestNotification);

export default router;