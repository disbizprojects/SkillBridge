// skillbridge-backend/utils/notificationUtils.js

import Notification from '../models/Notification.js';

/**
 * @desc Creates and saves a notification for a user.
 * @param {ObjectId} userId - The recipient user ID.
 * @param {string} type - The type of notification.
 * @param {string} message - The message content.
 * @param {ObjectId} referenceId - Optional ID of the related entity.
 * @param {string} referenceModel - Optional model name of the related entity.
 */
const sendNotification = async ({ userId, type, message, referenceId, referenceModel }) => {
    try {
        await Notification.create({
            user: userId,
            type,
            message,
            referenceId,
            referenceModel,
        });
        // In a production environment, this is where you would integrate
        // external services for Email/Push Notifications (FR-9).
        // console.log(`Notification sent to ${userId}: ${message}`);
    } catch (error) {
        console.error('Error sending notification:', error);
    }
};

export default sendNotification;