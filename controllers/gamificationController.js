// skillbridge-backend/controllers/gamificationController.js

import asyncHandler from 'express-async-handler';
import Analytics from '../models/Analytics.js';
import { getTopUsers } from '../utils/gamificationUtils.js';

// @desc    Get user's personal analytics dashboard (FR-17)
// @route   GET /api/analytics
// @access  Private
const getUserAnalytics = asyncHandler(async (req, res) => {
    const analytics = await Analytics.findOne({ user: req.user._id })
        .populate('user', 'name email level walletBalance');

    if (analytics) {
        res.json(analytics);
    } else {
        // Create an entry if none exists
        const newAnalytics = new Analytics({ user: req.user._id });
        await newAnalytics.save();
        res.json(newAnalytics);
    }
});

// @desc    Get the top users for the leaderboard (FR-19)
// @route   GET /api/leaderboard
// @access  Public
const getLeaderboard = asyncHandler(async (req, res) => {
    // The utility handles the ranking and sorting logic
    const topUsers = await getTopUsers(20); // Top 20 users

    res.json(topUsers);
});

export { getUserAnalytics, getLeaderboard };