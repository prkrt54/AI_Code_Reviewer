
import express from 'express';
import {
    register,
    login,
    profile,
    updateUserProfile,
    updateUserPassword
} from '../controllers/auth.controller.js';

import { authMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes
router.get('/profile', authMiddleware, profile);
router.put('/profile', authMiddleware, updateUserProfile);
router.put('/change-password', authMiddleware, updateUserPassword);

export default router;
