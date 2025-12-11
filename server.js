// skillbridge-backend/server.js (Finalized setup)

import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js'; // Import error middleware
import profileRoutes from './routes/profileRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// Main Routes
app.use('/api/users', userRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/courses', courseRoutes);
app.get('/', (req, res) => {
    res.send('SkillBridge API is running...');
});

// ERROR MIDDLEWARE (Must be last middleware)
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(
    PORT,
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`)
);
