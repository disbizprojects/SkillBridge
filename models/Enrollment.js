// skillbridge-backend/models/Enrollment.js

import mongoose from 'mongoose';

const enrollmentSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    course: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Course',
    },
    enrolledAt: {
        type: Date,
        default: Date.now,
    },
    // Tracking progress (simple completion status)
    isCompleted: {
        type: Boolean,
        default: false,
    },
    // Fee paid at the time of enrollment
    feePaid: {
        type: Number,
        required: true,
    }
}, {
    timestamps: true
});

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);
export default Enrollment;