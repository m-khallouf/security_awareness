import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db, { generateDefaultAvatar } from '../db.js';
import { config } from '../utils/config.js';

const SECRET = config.jwtSecret;

export const authController = {
    // Register a new user
    signup: async (req, res) => {
        const { username, email, password, language } = req.body;
        
        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            // Always generate default avatar for new users
            const userAvatar = generateDefaultAvatar(email);
            // Use provided language or default to English
            const userLanguage = language || 'en';

            db.run(
                'INSERT INTO users (username, email, password, avatar, language) VALUES (?, ?, ?, ?, ?)',
                [username, email, hashedPassword, userAvatar, userLanguage], 
                function (err) {
                    if (err) {
                        if (err.message.includes('UNIQUE')) {
                            return res.status(400).json({ error: 'User already exists' });
                        }
                        return res.status(500).json({ error: err.message });
                    }
                    res.json({ id: this.lastID, email });
                }
            );
        } catch (error) {
            res.status(500).json({ error: 'Failed to hash password' });
        }
    },

    // Login user
    login: (req, res) => {
        const { email, password } = req.body;
        
        db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
            if (err) {
                console.error('Database error during login:', err.message);
                return res.status(500).json({ error: err.message });
            }
            
            if (!user) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }

            try {
                const match = await bcrypt.compare(password, user.password);
                
                if (!match) {
                    return res.status(401).json({ error: 'Invalid credentials' });
                }

                const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: '7d' });
                res.json({ 
                    token, 
                    user: { 
                        id: user.id, 
                        email: user.email, 
                        username: user.username, 
                        avatar: user.avatar,
                        role: user.role,
                        language: user.language || 'en'
                    } 
                });
            } catch (error) {
                res.status(500).json({ error: 'Authentication failed' });
            }
        });
    },

    // Logout user - blacklist the token
    logout: (req, res) => {
        const token = req.token;

        db.run('INSERT INTO blacklisted_tokens (token) VALUES (?)', [token], function(err) {
            if (err) {
                console.error('Error blacklisting token:', err.message);
                return res.status(500).json({ error: 'Failed to logout' });
            }
            
            res.json({ message: 'Logged out successfully' });
        });
    },

    // Get current user info
    getCurrentUser: (req, res) => {
        db.get('SELECT id, username, email, role, score, avatar, language FROM users WHERE id = ?', [req.user.id], (err, user) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            
            res.json({ user });
        });
    },

    // Update user avatar
    updateAvatar: (req, res) => {
        const { avatar } = req.body;
        const userId = req.user.id;

        // Validate avatar data
        if (!avatar) {
            return res.status(400).json({ error: 'Avatar data is required' });
        }

        // Basic validation for base64 image
        if (!avatar.startsWith('data:image/')) {
            return res.status(400).json({ error: 'Invalid image format' });
        }

        // Check file size (base64 is roughly 4/3 of original size)
        const sizeInBytes = Math.round((avatar.length * 3) / 4);
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (sizeInBytes > maxSize) {
            return res.status(400).json({ error: 'Image size too large. Maximum 5MB allowed.' });
        }

        db.run('UPDATE users SET avatar = ? WHERE id = ?', [avatar, userId], function(err) {
            if (err) {
                console.error('Error updating avatar:', err.message);
                return res.status(500).json({ error: 'Failed to update avatar' });
            }

            // Get updated user data
            db.get('SELECT id, email, username, avatar FROM users WHERE id = ?', [userId], (err, user) => {
                if (err) {
                    console.error('Error fetching updated user:', err.message);
                    return res.status(500).json({ error: 'Failed to fetch updated user data' });
                }
                
                res.json({ 
                    message: 'Avatar updated successfully',
                    user: user
                });
            });
        });
    },

    // Update user language preference
    updateLanguage: (req, res) => {
        const { language } = req.body;
        const userId = req.user.id;

        if (!language) {
            return res.status(400).json({ error: 'Language is required' });
        }

        db.run('UPDATE users SET language = ? WHERE id = ?', [language, userId], function(err) {
            if (err) {
                console.error('Error updating language:', err.message);
                return res.status(500).json({ error: 'Failed to update language' });
            }

            res.json({ 
                message: 'Language updated successfully',
                language: language
            });
        });
    },

    // Update user theme preference
    updateTheme: (req, res) => {
        const { theme } = req.body;
        const userId = req.user.id;

        if (!theme) {
            return res.status(400).json({ error: 'Theme is required' });
        }

        db.run('UPDATE users SET theme = ? WHERE id = ?', [theme, userId], function(err) {
            if (err) {
                console.error('Error updating theme:', err.message);
                return res.status(500).json({ error: 'Failed to update theme' });
            } else {
                console.log('Updating theme for:', userId, theme);
            }

            res.json({ 
                message: 'Theme updated successfully',
                theme: theme
            });
        });
    }
};
