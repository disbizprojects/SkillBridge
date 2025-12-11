// skillbridge-backend/models/Profile.js

import mongoose from 'mongoose';

const profileSchema = mongoose.Schema(
    {
        // Links profile to User (One-to-One Relationship)
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
            unique: true, // Only one profile per user
        },
        // FR-5: Profile fields
        bio: {
            type: String,
        },
        profilePicture: {
            type: String, // URL to image
        },
        skillTags: {
            // Matches 'skillTags : list' in the diagram
            type: [String],
            default: [],
        },
        // Tutor-specific fields (from Class Diagram)
        department: {
            type: String,
        },
        availability: {
            type: Boolean,
            default: false,
        },
        // Learner-specific fields (from Class Diagram)
        studentID: {
            type: String,
        },
        classYear: {
            type: String,
        }
    },
    {
        timestamps: true,
    }
);

const Profile = mongoose.model('Profile', profileSchema);

export default Profile;