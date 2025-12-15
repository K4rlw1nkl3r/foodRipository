// src/routes/user.js
import express from 'express';
import userController from '../controllers/userController.js';
import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/profile', isAuthenticated, userController.getProfile);
router.put('/profile', isAuthenticated, userController.updateProfile);
router.delete('/profile', isAuthenticated, userController.deleteProfile);

export default router;