// skillbridge-backend/models/Comment.js

import mongoose from 'mongoose';

const commentSchema = mongoose.Schema({
    // postID (from Class Diagram)
    post: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'ForumPost',
    },
    // userID (from Class Diagram)
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    content: {
        type: String,
        required: true,
    },
}, {
    timestamps: true // includes timestamp/date field
});

const Comment = mongoose.model('Comment', commentSchema);
export default Comment;