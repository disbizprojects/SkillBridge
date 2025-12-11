// skillbridge-backend/models/Notification.js

import mongoose from 'mongoose';

const notificationSchema = mongoose.Schema({
    // userID (from Class Diagram)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // type (e.g., 'Session Reminder', 'Feedback Received', 'New Comment')
    type: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        required: true,
    },
    // Reference an entity (Session, ForumPost, etc.)
    referenceId: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'referenceModel',
    },
    referenceModel: {
        type: String,
        enum: ['Session', 'ForumPost', 'Course', 'Transaction'],
    },
    // isRead (from Class Diagram)
    isRead: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true // includes date field (FR-9)
});

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;