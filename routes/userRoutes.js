// skillbridge-backend/routes/userRoutes.js (Updated)

import express from 'express';
const router = express.Router();
import { registerUser, authUser } from '../controllers/userController.js';

// Register route
router.route('/register').post(registerUser);

// Login route
router.post('/login', authUser);

export default router;