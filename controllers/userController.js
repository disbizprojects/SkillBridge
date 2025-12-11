// skillbridge-backend/controllers/userController.js (Updated)

import asyncHandler from 'express-async-handler';
import generateToken from '../utils/generateToken.js';
import User from '../models/User.js';

// @desc    Register a new user (Existing code)
// @route   POST /api/users/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const user = await User.create({
        name,
        email,
        password, // The pre-save middleware will hash this automatically (NFR-4) [cite: 128]
        // Ensure role is a valid array of roles (FR-2) [cite: 102]
        role: Array.isArray(role) ? role : [role],
    });

    if (user) {
        // FR-3: The system shall use JWT-based authentication 
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            level: user.level,
            walletBalance: user.walletBalance,
            token: generateToken(user._id), // Send JWT with the response
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});
// @desc    Authenticate user & get token (Login)
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // Check if user exists AND if the password matches using the model method
    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id), // FR-3
        });
    } else {
        res.status(401); // Unauthorized
        throw new Error('Invalid email or password');
    }
});

export { registerUser, authUser }; // Export both functions