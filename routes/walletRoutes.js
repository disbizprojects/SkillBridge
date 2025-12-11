// skillbridge-backend/routes/walletRoutes.js

import express from 'express';
const router = express.Router();
import { protect } from '../middleware/authMiddleware.js';
import { depositTokens, getTransactionHistory } from '../controllers/walletController.js';

router.route('/deposit').post(protect, depositTokens);
router.route('/history').get(protect, getTransactionHistory);

export default router;