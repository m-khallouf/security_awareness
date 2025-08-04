import express from 'express';
import { quizController } from '../controllers/quizController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All quiz routes require authentication
router.use(authenticateToken);

router.post('/scores', quizController.saveScore);
router.get('/scores', quizController.getUserScores);
router.get('/scores/:quizType', quizController.getScoreByType);
router.post('/check-badge', quizController.checkAndAwardBadge);
router.get('/badges', quizController.getUserBadges);

export default router;