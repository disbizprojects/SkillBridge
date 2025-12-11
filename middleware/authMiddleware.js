// skillbridge-backend/middleware/authMiddleware.js

import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// Middleware to verify JWT and attach user object to the request
const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (Format: "Bearer <token>")
            token = req.headers.authorization.split(' ')[1];

            // Verify token and decode payload (user ID)
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find user by ID and attach it to the request (excluding password)
            req.user = await User.findById(decoded.id).select('-password');

            next();
        } catch (error) {
            console.error(error);
            res.status(401); // Unauthorized
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401); // Unauthorized
        throw new Error('Not authorized, no token');
    }
});

// Middleware for Role-Based Access Control (FR-4)
const role = (roles) => {
    return (req, res, next) => {
        // req.user is set by the 'protect' middleware
        if (!req.user || !roles.some(r => req.user.role.includes(r))) {
            res.status(403); // Forbidden
            throw new Error('Not authorized for this action. Missing required role(s).');
        }
        next();
    };
};

export { protect, role };