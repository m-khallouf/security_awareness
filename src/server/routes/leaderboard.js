import express from 'express';
import { quizController } from '../controllers/quizController.js';

const router = express.Router();

// Public leaderboard routes
router.get('/', quizController.getLeaderboard);
router.get('/overall', quizController.getLeaderboard);

export default router;
