// skillbridge-backend/routes/courseRoutes.js (Updated)

import express from 'express';
const router = express.Router();
import { protect, role } from '../middleware/authMiddleware.js';
import { createCourse, addLessonToCourse, getCourses, enrollInCourse } from '../controllers/courseController.js';

// Mentor specific routes (FR-7)
router.route('/')
    .post(protect, role(['Mentor']), createCourse) // Only mentors can create courses
    .get(getCourses); // Publicly viewable

// Lesson routes (FR-7)
router.route('/:courseId/lessons').post(protect, role(['Mentor']), addLessonToCourse);

// Enrollment route (FR-8)
router.route('/:courseId/enroll').post(protect, enrollInCourse);

export default router;