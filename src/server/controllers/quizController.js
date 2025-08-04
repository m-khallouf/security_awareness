import db from '../db.js';

export const quizController = {
    // Save or update quiz score for a user
    saveScore: (req, res) => {
        const { quizType, score, totalQuestions, answers } = req.body;
        const userId = req.user.id;

        if (!quizType || score === undefined || !totalQuestions) {
            return res.status(400).json({ error: 'Quiz type, score, and total questions are required' });
        }

        // First, check if a score for this quiz type already exists
        db.get(
            'SELECT * FROM quiz_scores WHERE user_id = ? AND quiz_type = ?',
            [userId, quizType],
            (err, existingScore) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }

                const answersJson = answers ? JSON.stringify(answers) : null;

                if (existingScore) {
                    // Quiz already taken - don't allow retakes
                    res.json({ 
                        message: 'Quiz already completed',
                        score: existingScore.score,
                        totalQuestions: existingScore.total_questions,
                        improved: false,
                        alreadyTaken: true
                    });
                } else {
                    // Insert new score
                    db.run(
                        'INSERT INTO quiz_scores (user_id, quiz_type, score, total_questions, answers) VALUES (?, ?, ?, ?, ?)',
                        [userId, quizType, score, totalQuestions, answersJson],
                        function(err) {
                            if (err) {
                                return res.status(500).json({ error: 'Failed to save score' });
                            }
                            res.json({ 
                                message: 'Score saved successfully',
                                score,
                                totalQuestions,
                                improved: true
                            });
                        }
                    );
                }
            }
        );
    },

    // Get all quiz scores for the current user
    getUserScores: (req, res) => {
        db.all(
            'SELECT quiz_type, score, total_questions, completed_at FROM quiz_scores WHERE user_id = ? ORDER BY completed_at DESC',
            [req.user.id],
            (err, scores) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                res.json({ scores });
            }
        );
    },

    // Get quiz scores for a specific quiz type
    getScoreByType: (req, res) => {
        const { quizType } = req.params;
        
        db.get(
            'SELECT quiz_type, score, total_questions, answers, completed_at FROM quiz_scores WHERE user_id = ? AND quiz_type = ?',
            [req.user.id, quizType],
            (err, score) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                
                if (score && score.answers) {
                    try {
                        score.answers = JSON.parse(score.answers);
                    } catch (e) {
                        console.error('Error parsing answers JSON:', e);
                        score.answers = null;
                    }
                }
                
                res.json({ score });
            }
        );
    },

    // Get leaderboard
    getLeaderboard: (req, res) => {
        db.all( `SELECT u.id, u.username, u.avatar, COUNT(qs.quiz_type) as quizzes_completed,
            SUM(qs.score) as total_points, SUM(qs.total_questions) as total_possible_points,
            ROUND(AVG(CAST(qs.score AS FLOAT) / qs.total_questions * 100), 1) as avg_percentage,
            COUNT(CASE WHEN qs.score = qs.total_questions THEN 1 END) as perfect_scores,
            MAX(qs.completed_at) as last_activity FROM users u LEFT JOIN quiz_scores qs ON u.id = qs.user_id 
            GROUP BY u.id, u.username, u.avatar HAVING total_points > 0
            ORDER BY total_points DESC, avg_percentage DESC, last_activity ASC LIMIT 50`, [],
            (err, leaderboard) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                res.json({ leaderboard });
            }
        );
    },

    // Check and award badge for perfect score
    checkAndAwardBadge: (req, res) => {
        const { quizType, score, totalQuestions } = req.body;
        const userId = req.user.id;

        console.log(`Badge check for user ${userId}: ${quizType}, score: ${score}/${totalQuestions}`);

        // Only award badge for perfect scores
        if (score !== totalQuestions) {
            console.log('Badge not awarded: not a perfect score');
            return res.json({ badgeAwarded: false });
        }

        // Find the badge for this quiz type
        db.get(
            'SELECT * FROM badges WHERE quiz_type = ? AND requirement_type = "perfect_score"',
            [quizType],
            (err, badge) => {
                if (err) {
                    console.error('Error finding badge:', err);
                    return res.status(500).json({ error: 'Database error' });
                }

                if (!badge) {
                    console.log(`No badge found for quiz type: ${quizType}`);
                    return res.json({ badgeAwarded: false });
                }

                console.log(`Found badge: ${badge.display_name}`);

                // Check if user already has this badge
                db.get(
                    'SELECT * FROM user_badges WHERE user_id = ? AND badge_id = ?',
                    [userId, badge.id],
                    (err, existingBadge) => {
                        if (err) {
                            console.error('Error checking existing badge:', err);
                            return res.status(500).json({ error: 'Database error' });
                        }

                        if (existingBadge) {
                            console.log('Badge already awarded to this user');
                            return res.json({ badgeAwarded: false });
                        }

                        // Award the badge
                        db.run(
                            'INSERT INTO user_badges (user_id, badge_id) VALUES (?, ?)',
                            [userId, badge.id],
                            function(err) {
                                if (err) {
                                    console.error('Error awarding badge:', err);
                                    return res.status(500).json({ error: 'Failed to award badge' });
                                }

                                console.log(`Badge awarded: ${badge.display_name} to user ${userId}`);

                                res.json({
                                    badgeAwarded: true,
                                    badge: {
                                        id: badge.id,
                                        name: badge.name,
                                        display_name: badge.display_name,
                                        description: badge.description,
                                        image_path: badge.image_path
                                    }
                                });
                            }
                        );
                    }
                );
            }
        );
    },

    // Get user's badges
    getUserBadges: (req, res) => {
        db.all(
            `SELECT b.*, ub.earned_at 
             FROM badges b
             JOIN user_badges ub ON b.id = ub.badge_id
             WHERE ub.user_id = ?
             ORDER BY ub.earned_at DESC`,
            [req.user.id],
            (err, badges) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                res.json({ badges });
            }
        );
    }
};
