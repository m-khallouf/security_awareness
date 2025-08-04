import db from '../db.js';

export const adminController = {
    // Get all users (admin only)
    getAllUsers: (req, res) => {
        db.all('SELECT id, username, email, role, score, avatar FROM users', [], (err, users) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.json({ users });
        });
    },

    // Update user role (admin only)
    updateUserRole: (req, res) => {
        const { id } = req.params;
        const { role } = req.body;
        
        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ error: 'Invalid role. Must be "user" or "admin"' });
        }
        
        db.run('UPDATE users SET role = ? WHERE id = ?', [role, id], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            if (this.changes === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            res.json({ message: 'User role updated successfully' });
        });
    },

    // Delete user (admin only)
    deleteUser: (req, res) => {
        const { id } = req.params;
        
        // Prevent admin from deleting themselves
        if (parseInt(id) === req.user.id) {
            return res.status(400).json({ error: 'Cannot delete your own account' });
        }
        
        db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            if (this.changes === 0) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            res.json({ message: 'User deleted successfully' });
        });
    },

    // Get all quiz scores across all users
    getAllQuizScores: (req, res) => {
        db.all(
            `SELECT u.username, u.email, qs.quiz_type, qs.score, qs.total_questions, qs.completed_at 
             FROM quiz_scores qs 
             JOIN users u ON qs.user_id = u.id 
             ORDER BY qs.completed_at DESC`,
            [],
            (err, scores) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                res.json({ scores });
            }
        );
    },

    // Get quiz performance statistics
    getQuizStats: (req, res) => {
        db.all(
            `SELECT 
                quiz_type,
                COUNT(*) as attempts,
                AVG(CAST(score AS FLOAT) / total_questions * 100) as avg_percentage,
                COUNT(CASE WHEN score = total_questions THEN 1 END) as perfect_scores
             FROM quiz_scores 
             GROUP BY quiz_type
             ORDER BY quiz_type`,
            [],
            (err, stats) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }
                res.json({ stats });
            }
        );
    }
};
