// skillbridge-backend/models/Lesson.js

import mongoose from 'mongoose';

const lessonSchema = mongoose.Schema({
    // courseID: Links lesson back to its parent course
    course: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'Course',
    },
    title: { type: String, required: true },
    contentURL: { type: String, required: true }, // For resource sharing/video (FR-6)
    order: { type: Number, required: true }, // Order of lesson in the course
}, {
    timestamps: true
});

const Lesson = mongoose.model('Lesson', lessonSchema);
export default Lesson;