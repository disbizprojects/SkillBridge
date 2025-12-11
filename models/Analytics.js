// skillbridge-backend/models/Analytics.js

import mongoose from 'mongoose';

const analyticsSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        unique: true, // One analytics profile per user
    },
    // FR-17: Tracked Metrics
    totalSessions: {
        type: Number,
        default: 0,
    },
    totalCoursesTaught: {
        type: Number,
        default: 0,
    },
    totalEnrollments: {
        type: Number,
        default: 0,
    },
    // Average rating is primarily driven by Feedback model (FR-16)
    avgRating: {
        type: Number,
        default: 0,
    },
    totalEarnings: {
        type: Number, // Total tokens earned
        default: 0,
    },
    // Used to track progress for the Level System (FR-20)
    xp: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true
});

const Analytics = mongoose.model('Analytics', analyticsSchema);
export default Analytics;