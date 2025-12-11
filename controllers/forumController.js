// skillbridge-backend/controllers/forumController.js

import asyncHandler from 'express-async-handler';
import ForumPost from '../models/ForumPost.js';
import Comment from '../models/Comment.js';
import sendNotification from '../utils/notificationUtils.js';
// @desc    Create a new forum post (FR-18)
// @route   POST /api/forum
// @access  Private
const createPost = asyncHandler(async (req, res) => {
    const { title, content, tags } = req.body;

    const post = new ForumPost({
        user: req.user._id,
        title,
        content,
        tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
});

// @desc    Get all forum posts, populated with user info
// @route   GET /api/forum
// @access  Public
const getPosts = asyncHandler(async (req, res) => {
    // Basic pagination/sort could be added here
    const posts = await ForumPost.find({})
        .populate('user', 'name role') // Populate the user who created the post
        .sort({ createdAt: -1 }); // Latest posts first

    res.json(posts);
});

// @desc    Get a single post and its comments
// @route   GET /api/forum/:postId
// @access  Public
const getPostDetails = asyncHandler(async (req, res) => {
    const post = await ForumPost.findById(req.params.postId)
        .populate('user', 'name role')
        .populate({
            path: 'comments',
            populate: { path: 'user', select: 'name role' } // Populate user inside comments
        });

    if (post) {
        // Increment view count
        post.viewCount += 1;
        await post.save();
        res.json(post);
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
});

// @desc    Add a comment to a forum post (FR-18)
// @route   POST /api/forum/:postId/comments
// @access  Private
const addComment = asyncHandler(async (req, res) => {
    const { content } = req.body;
    const post = await ForumPost.findById(req.params.postId);

    if (post) {
        const comment = new Comment({
            post: post._id,
            user: req.user._id,
            content,
        });
        
        const createdComment = await comment.save();

        // Add the comment reference to the post
        post.comments.push(createdComment._id);
        await post.save();
        
        // Return the new comment, populated with user details for immediate display
        await createdComment.populate('user', 'name role');
        // --- NOTIFICATION INTEGRATION (FR-18) ---
        // Notify the post creator (if not the commenter)
        if (post.user.toString() !== req.user._id.toString()) {
            await sendNotification({
                userId: post.user,
                type: 'New_Comment',
                message: `${req.user.name} commented on your post: "${post.title.substring(0, 30)}..."`,
                referenceId: post._id,
                referenceModel: 'ForumPost'
            });
        }

        res.status(201).json(createdComment);
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
});

export { createPost, getPosts, getPostDetails, addComment };