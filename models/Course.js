// skillbridge-backend/models/Course.js

import mongoose from 'mongoose';

const courseSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    // Price in Tokens (as per Wallet/Token system - FR-11)
    price: { type: Number, required: true, default: 0 },
    // createdBy: Mentor/Tutor ID (from Class Diagram)
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // Array to store Lesson IDs (or embed lessons if simpler, but linking is better for large courses)
    lessons: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Lesson',
        },
    ],
    averageRating: { type: Number, default: 0 },
    enrollmentCount: { type: Number, default: 0 },
}, {
    timestamps: true
});

const Course = mongoose.model('Course', courseSchema);
export default Course;