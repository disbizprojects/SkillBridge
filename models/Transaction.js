// skillbridge-backend/models/Transaction.js

import mongoose from 'mongoose';

const transactionSchema = mongoose.Schema({
    // walletID: user who owns the wallet
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User',
    },
    // amount in tokens
    amount: {
        type: Number,
        required: true,
    },
    // type: CREDIT (add tokens) or DEBIT (spend tokens)
    type: {
        type: String,
        required: true,
        enum: ['CREDIT', 'DEBIT', 'PAYOUT', 'REFUND'],
    },
    // reason for transaction (e.g., 'Course Enrollment', 'Session Fee', 'Stripe Deposit')
    description: {
        type: String,
    },
    // References a session or course if applicable
    referenceId: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'referenceModel',
    },
    referenceModel: {
        type: String,
        enum: ['Session', 'Course'],
    },
}, {
    timestamps: true
});

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;