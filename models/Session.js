// skillbridge-backend/models/Session.js

import mongoose from 'mongoose';

const sessionSchema = mongoose.Schema({
    // tutorID (from Class Diagram)
    tutor: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // learnerID (from Class Diagram)
    learner: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: {
        type: String,
        required: true,
    },
    dateTime: {
        type: Date,
        required: true,
    },
    duration: {
        type: Number, // Duration in minutes (e.g., 30, 60, 90)
        required: true,
    },
    // Status: Pending, Booked, Completed, Cancelled
    status: {
        type: String,
        required: true,
        default: 'Pending',
        enum: ['Pending', 'Booked', 'Completed', 'Cancelled', 'Live'],
    },
    // meetingLink (from Class Diagram) - For Live Video & Chat (FR-10)
    meetingLink: {
        type: String,
        required: true,
    },
    // Fee in tokens (for transaction processing)
    fee: {
        type: Number,
        required: true,
    },
    // Flag to check if feedback/rating has been given (FR-15)
    isRated: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true
});

const Session = mongoose.model('Session', sessionSchema);
export default Session;