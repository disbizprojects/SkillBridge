// skillbridge-backend/controllers/walletController.js

import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Transaction from '../models/Transaction.js';

// Placeholder for Stripe/API integration (FR-12)
// @desc    Simulate adding tokens to wallet (via payment API)
// @route   POST /api/wallet/deposit
// @access  Private
const depositTokens = asyncHandler(async (req, res) => {
    const { amount } = req.body;
    const user = req.user; 

    // Simulation of payment success via Stripe API (FR-12)
    if (!amount || amount <= 0) {
        res.status(400);
        throw new Error('Invalid deposit amount');
    }

    // 1. Update user balance (FR-11)
    user.walletBalance += amount;
    await user.save();

    // 2. Record transaction (FR-11)
    await Transaction.create({
        user: user._id,
        amount,
        type: 'CREDIT',
        description: `Deposit via payment API (Simulated)`,
    });

    res.json({ 
        message: `${amount} tokens successfully added.`,
        newBalance: user.walletBalance 
    });
});

// @desc    Get user's transaction history
// @route   GET /api/wallet/history
// @access  Private
const getTransactionHistory = asyncHandler(async (req, res) => {
    const history = await Transaction.find({ user: req.user._id })
        .sort({ createdAt: -1 });

    res.json(history);
});


export { depositTokens, getTransactionHistory };