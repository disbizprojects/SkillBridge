// skillbridge-backend/controllers/courseController.js

import asyncHandler from 'express-async-handler';
import Course from '../models/Course.js';
import Lesson from '../models/Lesson.js';
import Enrollment from '../models/Enrollment.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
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
// @desc    Enroll a learner in a course (FR-8)
// @route   POST /api/courses/:courseId/enroll
// @access  Private/Learner
const enrollInCourse = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId).populate('createdBy', 'name');
    const user = req.user;

    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    // Check if already enrolled
    const alreadyEnrolled = await Enrollment.findOne({ user: user._id, course: course._id });
    if (alreadyEnrolled) {
        res.status(400);
        throw new Error('Already enrolled in this course');
    }
    
    const enrollmentFee = course.price;
    
    // 1. Process Token Debit from Learner (FR-11)
    if (user.walletBalance < enrollmentFee) {
        res.status(400);
        throw new Error('Insufficient tokens to enroll in the course.');
    }
    
    user.walletBalance -= enrollmentFee;
    await user.save();
    
    await Transaction.create({
        user: user._id,
        amount: enrollmentFee,
        type: 'DEBIT',
        description: `Course enrollment fee: ${course.title}`,
        referenceId: course._id,
        referenceModel: 'Course'
    });
    
    // 2. Process Token Credit to Mentor (FR-11)
    const mentor = await User.findById(course.createdBy._id);
    mentor.walletBalance += enrollmentFee;
    await mentor.save();

    await Transaction.create({
        user: mentor._id,
        amount: enrollmentFee,
        type: 'CREDIT',
        description: `Course earnings: ${course.title}`,
        referenceId: course._id,
        referenceModel: 'Course'
    });

    // 3. Create Enrollment record (FR-8)
    const enrollment = new Enrollment({
        user: user._id,
        course: course._id,
        feePaid: enrollmentFee,
    });
    await enrollment.save();

    // 4. Update Course Stats
    course.enrollmentCount += 1;
    await course.save();

    res.status(201).json({ message: `Successfully enrolled in ${course.title}`, enrollment });
});

export { createCourse, addLessonToCourse, getCourses, enrollInCourse }; // Export the new function
