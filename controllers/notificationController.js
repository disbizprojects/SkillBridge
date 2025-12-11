// skillbridge-backend/controllers/notificationController.js

import asyncHandler from 'express-async-handler';
import Notification from '../models/Notification.js';
import sendNotification from '../utils/notificationUtils.js';

// @desc    Get current user's notifications (FR-9: View Notifications)
// @route   GET /api/notifications
// @access  Private
const getNotifications = asyncHandler(async (req, res) => {
    const notifications = await Notification.find({ user: req.user._id })
        .sort({ createdAt: -1 })
        .limit(50); // Limit to last 50 notifications

    res.json(notifications);
});

// @desc    Mark a notification as read (FR-9: View Notifications)
// @route   PUT /api/notifications/:id/read
// @access  Private
const markAsRead = asyncHandler(async (req, res) => {
    const notification = await Notification.findById(req.params.id);

    if (notification) {
        // Ensure the user owns the notification
        if (notification.user.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('Not authorized to update this notification.');
        }

        notification.isRead = true;
        const updatedNotification = await notification.save();
        res.json(updatedNotification);
    } else {
        res.status(404);
        throw new Error('Notification not found');
    }
});

// @desc    Simulate/Manual send for testing (Admin feature, not tied to a specific FR)
// @route   POST /api/notifications/test
// @access  Private/Admin
const sendTestNotification = asyncHandler(async (req, res) => {
    const { userId, type, message } = req.body;
    
    // Check for Admin role (using the middleware in the route)

    await sendNotification({ 
        userId, 
        type, 
        message, 
        referenceId: req.user._id, 
        referenceModel: 'User' 
    });

    res.json({ message: `Notification queued for user ${userId}` });
});

export { getNotifications, markAsRead, sendTestNotification };