// skillbridge-backend/models/ForumPost.js

import mongoose from 'mongoose';

const forumPostSchema = mongoose.Schema({
    // userID (from Class Diagram)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    title: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    // Array to hold Comment references
    comments: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Comment',
        }
    ],
    // Optional: tags for topic filtering
    tags: {
        type: [String],
        default: [],
    },
    viewCount: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true // includes timestamp/date field
});

const ForumPost = mongoose.model('ForumPost', forumPostSchema);
export default ForumPost;