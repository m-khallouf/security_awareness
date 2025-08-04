export const validateSignup = (req, res, next) => {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Username, email, and password are required' });
    }
    
    if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long' });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    
    next();
};

export const validateLogin = (req, res, next) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
    }
    
    next();
};

export const validateQuizScore = (req, res, next) => {
    const { quizType, score, totalQuestions } = req.body;
    
    if (!quizType || score === undefined || !totalQuestions) {
        return res.status(400).json({ error: 'Quiz type, score, and total questions are required' });
    }
    
    if (typeof score !== 'number' || typeof totalQuestions !== 'number') {
        return res.status(400).json({ error: 'Score and total questions must be numbers' });
    }
    
    if (score < 0 || score > totalQuestions) {
        return res.status(400).json({ error: 'Invalid score range' });
    }
    
    next();
};