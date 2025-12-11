// skillbridge-backend/controllers/courseController.js

import asyncHandler from 'express-async-handler';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';

// @desc    Create a micro-course (FR-7)
// @route   POST /api/courses
// @access  Private/Mentor
const createCourse = asyncHandler(async (req, res) => {
    const { title, description, price } = req.body;
    
    // Only Mentors can create courses (enforced by RBAC middleware in route)
    const course = new Course({
        title,
        description,
        price,
        createdBy: req.user._id, 
    });

    const createdCourse = await course.save();
    res.status(201).json(createdCourse);
});

// @desc    Add a lesson to a course (Part of FR-7: Edit)
// @route   POST /api/courses/:courseId/lessons
// @access  Private/Mentor (must be the creator)
const addLessonToCourse = asyncHandler(async (req, res) => {
    const { title, contentURL, order } = req.body;
    const course = await Course.findById(req.params.courseId);

    if (course) {
        // Authorization check: Only creator can add lessons
        if (course.createdBy.toString() !== req.user._id.toString()) {
            res.status(403);
            throw new Error('User not authorized to modify this course');
        }

        const lesson = new Lesson({
            course: course._id,
            title,
            contentURL,
            order: order || course.lessons.length + 1, // Set order or auto-increment
        });

        const createdLesson = await lesson.save();
        course.lessons.push(createdLesson._id);
        await course.save();

        res.status(201).json(createdLesson);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Get all courses (for browsing)
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({}).populate('createdBy', 'name');
    res.json(courses);
});

export { createCourse, addLessonToCourse, getCourses };