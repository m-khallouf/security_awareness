import express from 'express';
import { authController } from '../controllers/authController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/signup', authController.signup);
router.post('/login', authController.login);

// Protected routes
router.post('/logout', authenticateToken, authController.logout);
router.get('/me', authenticateToken, authController.getCurrentUser);
router.post('/update-avatar', authenticateToken, authController.updateAvatar);
router.post('/update-language', authenticateToken, authController.updateLanguage);
router.post('/update-theme', authenticateToken, authController.updateTheme);

export default router;