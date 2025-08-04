import jwt from 'jsonwebtoken';
import db from '../db.js';
import { config } from '../utils/config.js';

const SECRET = config.jwtSecret;

// Middleware to verify JWT token and check if it's blacklisted
export const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    // Check if token is blacklisted
    db.get('SELECT * FROM blacklisted_tokens WHERE token = ?', [token], (err, blacklistedToken) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (blacklistedToken) {
            return res.status(401).json({ error: 'Token has been invalidated' });
        }

        // Verify the token
        jwt.verify(token, SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ error: 'Invalid or expired token' });
            }
            req.user = user;
            req.token = token;
            next();
        });
    });
};

// Middleware to check if user is admin
export const requireAdmin = (req, res, next) => {
    // Get user details from database to check role
    db.get('SELECT * FROM users WHERE id = ?', [req.user.id], (err, user) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (!user || user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin access required' });
        }
        
        next();
    });
};
