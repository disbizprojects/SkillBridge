// skillbridge-backend/models/Feedback.js

import mongoose from 'mongoose';

const feedbackSchema = mongoose.Schema({
    session: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Session',
        unique: true, // One feedback per session
    },
    // The user giving the feedback (givenBy)
    givenBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // The user receiving the rating (Mentor/Tutor)
    givenTo: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // rating (1 to 5 stars) - FR-15
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5,
    },
    // comment - FR-15
    comment: {
        type: String,
    }
}, {
    timestamps: true
});

// Index for quick lookup of a mentor's reviews
feedbackSchema.index({ givenTo: 1 });

const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;