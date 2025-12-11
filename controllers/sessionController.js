// skillbridge-backend/controllers/sessionController.js

import asyncHandler from 'express-async-handler';
import Session from '../models/Session.js';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';
import { updateLevelAndPoints, REWARD_POINTS } from '../utils/gamificationUtils.js'
import sendNotification from '../utils/notificationUtils.js'; // Import the utility
// Helper function to handle token transfer (FR-11)
const processSessionFee = async (learnerId, tutorId, fee, sessionId) => {
    // 1. Debit Learner
    const learner = await User.findById(learnerId);
    if (learner.walletBalance < fee) {
        throw new Error('Insufficient tokens to book the session.');
    }
    learner.walletBalance -= fee;
    await learner.save();
    
    await Transaction.create({
        user: learnerId,
        amount: fee,
        type: 'DEBIT',
        description: `Session fee to Tutor: ${tutorId}`,
        referenceId: sessionId,
        referenceModel: 'Session'
    });

    // 2. Credit Tutor (FR-11)
    const tutor = await User.findById(tutorId);
    tutor.walletBalance += fee;
    await tutor.save();

    await Transaction.create({
        user: tutorId,
        amount: fee,
        type: 'CREDIT',
        description: `Session earnings from Learner: ${learnerId}`,
        referenceId: sessionId,
        referenceModel: 'Session'
    });
};

// @desc    Book a new session (FR-8)
// @route   POST /api/sessions/book
// @access  Private/Learner
const bookSession = asyncHandler(async (req, res) => {
    const { tutorId, title, dateTime, duration, fee, meetingLink } = req.body;
    
    // Basic checks
    if (req.user._id.toString() === tutorId) {
        res.status(400);
        throw new Error('Cannot book a session with yourself.');
    }

    // 1. Create the session
    const session = new Session({
        tutor: tutorId,
        learner: req.user._id,
        title,
        dateTime,
        duration,
        fee,
        meetingLink,
        status: 'Booked' // Automatically 'Booked' upon transaction success
    });

    // 2. Process token transfer
    await processSessionFee(req.user._id, tutorId, fee, session._id);

    // 3. Save the session
    const createdSession = await session.save();

    // TO-DO: Implement Notification logic here (FR-9: Session Reminder Notifications)
    // Notify Tutor of new booking
    await sendNotification({
        userId: tutorId,
        type: 'Session_Booked',
        message: `${req.user.name} booked your session: ${title}`,
        referenceId: createdSession._id,
        referenceModel: 'Session'
    });
    // Notify Learner of confirmation
    await sendNotification({
        userId: req.user._id,
        type: 'Session_Confirmed',
        message: `Your session ${title} is confirmed for ${dateTime}.`,
        referenceId: createdSession._id,
        referenceModel: 'Session'
    });
    res.status(201).json(createdSession);
});

// @desc    Start a session (Change status to 'Live' - FR-10)
// @route   PUT /api/sessions/:id/start
// @access  Private/Tutor or Learner
const startSession = asyncHandler(async (req, res) => {
    const session = await Session.findById(req.params.id);

    if (session) {
        // Only the participating tutor or learner can start the session
        if (
            session.tutor.toString() !== req.user._id.toString() &&
            session.learner.toString() !== req.user._id.toString()
        ) {
            res.status(403);
            throw new Error('Not authorized to start this session.');
        }

        session.status = 'Live';
        const updatedSession = await session.save();
        res.json(updatedSession);
    } else {
        res.status(404);
        throw new Error('Session not found');
    }
});
// @desc    Mark a session as completed (FR-10: End Session)
// @route   PUT /api/sessions/:id/complete
// @access  Private/Tutor
const completeSession = asyncHandler(async (req, res) => {
    // ... (existing logic to find and authorize session) ...

    if (session) {
        // ... (existing authorization check) ...

        session.status = 'Completed';
        const updatedSession = await session.save();
        
        // --- GAMIFICATION INTEGRATION ---
        // Reward Tutor for completing the session (FR-20)
        await updateLevelAndPoints(session.tutor, 'SESSION_COMPLETED'); 
        
        // Reward Learner for completing the session (FR-20)
        await updateLevelAndPoints(session.learner, 'SESSION_COMPLETED'); 
        // ---------------------------------
        // --- NOTIFICATION INTEGRATION (FR-10, FR-15 Trigger) ---
    // Notify Learner to leave feedback
    await sendNotification({
        userId: session.learner,
        type: 'Session_Completed',
        message: `Session ${session.title} complete. Please leave a rating and feedback!`,
        referenceId: session._id,
        referenceModel: 'Session'
    });
        res.json(updatedSession);

    } else {
        res.status(404);
        throw new Error('Session not found');
    }
    
});

export { bookSession, startSession, completeSession };