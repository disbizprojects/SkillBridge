// skillbridge-backend/models/Leaderboard.js

import mongoose from 'mongoose';

const leaderboardSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
        unique: true, // Only one entry per user
    },
    // Rank will be calculated dynamically or via scheduled task
    rank: {
        type: Number,
        default: 0,
    },
    // level is stored in User but tracked here for quick display/sorting (FR-20)
    level: {
        type: Number,
        required: true,
    },
    // Points will be the primary sorting mechanism (equivalent to score/reputation points)
    reputationPoints: {
        type: Number,
        default: 0,
    },
    // Last time the entry was updated
    lastUpdated: {
        type: Date,
        default: Date.now,
    }
}, {
    timestamps: true
});

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
export default Leaderboard;