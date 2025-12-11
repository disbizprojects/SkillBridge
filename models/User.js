// skillbridge-backend/models/User.js

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// Define the core User schema based on the Class Diagram 
const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        // The password should be hashed/private 
        password: {
            type: String,
            required: true,
        },
        // FR-2: The system shall allow users to select their role (Learner, Mentor, or Both) [cite: 102]
        role: {
            type: [String], // Array to support multiple roles (e.g., ['Learner', 'Mentor']) 
            required: true,
            default: ['Learner'],
            enum: ['Learner', 'Mentor', 'Admin'], // Enforcing valid roles
        },
        // Attributes for Gamification/Profile 
        bio: {
            type: String,
            default: '',
        },
        level: {
            type: Number,
            default: 1, // Base Level 
        },
        walletBalance: {
            type: Number,
            default: 0, // Initial token/credit balance 
        },
        // Learner-specific (Student ID, Class/Year) can be part of the main user model or a separate profile model
        // For simplicity, we keep the core user fields here.
    },
    {
        timestamps: true, // Auto-generates createdAt and updatedAt fields
    }
);

// Middleware to hash the password before saving (NFR-4) [cite: 128]
userSchema.pre('save', async function (next) {
    // Only run if the password field is modified
    if (!this.isModified('password')) {
        next();
    }

    // Hash password securely using bcrypt [cite: 128]
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare entered password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);

export default User;