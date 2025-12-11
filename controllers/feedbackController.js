// skillbridge-backend/controllers/feedbackController.js

import asyncHandler from 'express-async-handler';
import Feedback from '../models/Feedback.js';
import Session from '../models/Session.js';
import Profile from '../models/Profile.js'; // To update profile/mentor stats
import { updateLevelAndPoints, REWARD_POINTS } from '../utils/gamificationUtils.js';
// Helper function to calculate and update a mentor's average rating (FR-16)
const updateMentorRating = async (mentorId) => {
    // Calculate average rating for the mentor
    const stats = await Feedback.aggregate([
        { $match: { givenTo: mentorId } },
        { $group: { 
            _id: '$givenTo', 
            averageRating: { $avg: '$rating' },
            ratingCount: { $sum: 1 } 
        }}
    ]);

    if (stats.length > 0) {
        const { averageRating } = stats[0];
        // Update the mentor's profile (using the separate Profile model for stats)
        await Profile.findOneAndUpdate(
            { user: mentorId },
            { averageRating: averageRating.toFixed(2) }, // FR-16
            { upsert: true } // Create if not exists
        );
    }
};

// @desc    Add a rating and feedback after a session (FR-15)
// @route   POST /api/feedback/:sessionId
// @access  Private/Learner

const addFeedback = asyncHandler(async (req, res) => {
    // ... (existing logic and checks) ...

    if (session.status !== 'Completed' || session.isRated) {
        // ... (error) ...
    }

    const feedback = await Feedback.create({
        // ... (fields) ...
    });

    // Mark session as rated
    session.isRated = true;
    await session.save();

    // Update the mentor's overall rating (FR-16)
    await updateMentorRating(session.tutor);
    
    // --- GAMIFICATION INTEGRATION ---
    // Reward Learner for giving feedback (active participation) (FR-20)
    await updateLevelAndPoints(learnerId, 'FEEDBACK_RECEIVED'); 
    // ---------------------------------

    res.status(201).json(feedback);
});

export { addFeedback };