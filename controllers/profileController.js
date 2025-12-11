// skillbridge-backend/controllers/profileController.js

import asyncHandler from 'express-async-handler';
import Profile from '../models/Profile.js';

// @desc    Get user profile (Current user's or another user's)
// @route   GET /api/profile/:userId
// @access  Private (but accessible to view other profiles)
const getProfile = asyncHandler(async (req, res) => {
    const profile = await Profile.findOne({ user: req.params.userId }).populate('user', 'name email role level'); // FR-5: Populate user details

    if (profile) {
        res.json(profile);
    } else {
        res.status(404);
        throw new Error('Profile not found');
    }
});

// @desc    Create or Update user profile
// @route   POST /api/profile
// @access  Private
const createOrUpdateProfile = asyncHandler(async (req, res) => {
    const { bio, profilePicture, skillTags, department, availability, studentID, classYear } = req.body;

    const profileFields = {
        user: req.user._id,
        bio,
        profilePicture,
        skillTags: skillTags.split(',').map(tag => tag.trim()), // Handle comma-separated tags
        department,
        availability,
        studentID,
        classYear
    };

    let profile = await Profile.findOne({ user: req.user._id });

    if (profile) {
        // Update profile (FR-5)
        profile = await Profile.findOneAndUpdate(
            { user: req.user._id },
            { $set: profileFields },
            { new: true }
        );
        return res.json(profile);
    } else {
        // Create profile (FR-5)
        profile = new Profile(profileFields);
        await profile.save();
        res.status(201).json(profile);
    }
});

export { getProfile, createOrUpdateProfile };