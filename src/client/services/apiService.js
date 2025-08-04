import { API_URL } from '../store/config';

class ApiService {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('authToken');
    
    // Debug: Log token info
    console.log('Making request to:', endpoint);
    console.log('Token exists:', !!token);
    
    const config = {
        headers: {
            ...(token && { Authorization: `Bearer ${token}` }),
            ...options.headers,
        },
        credentials: 'include',
        ...options,
    };

    // Only set Content-Type for non-FormData requests
    if (!(options.body instanceof FormData)) {
        config.headers['Content-Type'] = 'application/json';
    }

    try {
        const response = await fetch(url, config);
        
        if (!response.ok) {
            if (response.status === 401 || response.status === 403) {
                console.log('Auth failed, status:', response.status);
            }
            
            const error = await response.json();
            throw new Error(error.error || 'Request failed');
        }
        
        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
}

    // Auth methods
    async signup(userData) {
        return this.request('/api/auth/signup', {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }

    async login(credentials) {
        return this.request('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    }

    async logout() {
        return this.request('/api/auth/logout', {
            method: 'POST',

        });
    }

    async getCurrentUser() {
        return this.request('/api/auth/me');
    }

    // Quiz methods
    async saveQuizScore(scoreData) {
        return this.request('/api/quiz/scores', {
            method: 'POST',
            body: JSON.stringify(scoreData),
        });
    }

    async getUserQuizScores() {
        return this.request('/api/quiz/scores');
    }

    async getQuizScore(quizType) {
        return this.request(`/api/quiz/scores/${quizType}`);
    }

    async checkBadgeAward(quizType, score, totalQuestions) {
        return this.request('/api/quiz/check-badge', {
            method: 'POST',
            body: JSON.stringify({
                quizType,
                score,
                totalQuestions
            }),
        });
    }

    // profile screen methods
    async getUserBadges() {
        return this.request('/api/quiz/badges');
    }

    async updateAvatar(avatar) {
        return this.request('/api/auth/update-avatar', {
            method: 'POST',
            body: JSON.stringify({ avatar }),
        });
    }

    async updateLanguage(language) {
        return this.request('/api/auth/update-language', {
            method: 'POST',
            body: JSON.stringify({ language }),
        });
    }

    
    async updateTheme(theme, userId) {
        return this.request('/api/auth/update-theme', {
            method: 'POST',
            body: JSON.stringify({ theme, userId }),
        });
    }

    // Leaderboard methods
    async getLeaderboard() {
        return this.request('/api/leaderboard');
    }

    // Admin methods
    async getAllUsers() {
        return this.request('/api/admin/users');
    }

    async updateUserRole(userId, role) {
        return this.request(`/api/admin/users/${userId}/role`, {
            method: 'PUT',
            body: JSON.stringify({ role }),
        });
    }

    async deleteUser(userId) {
        return this.request(`/api/admin/users/${userId}`, {
            method: 'DELETE',
        });
    }

    async getAllQuizScores() {
        return this.request('/api/admin/quiz-scores');
    }

    async saveQuizScore(quizType, score, totalQuestions, answers) {
        return this.request('/api/quiz/scores', {
            method: 'POST',
            body: JSON.stringify({ quizType, score, totalQuestions, answers }),
        });
    }

    async getQuizStats() {
        return this.request('/api/admin/quiz-stats');
    }

    // URL Scanning methods
    async submitUrlScan(url) {
        return this.request('/api/scan-url', {
            method: 'POST',
            body: JSON.stringify({ url }),
        });
    }

    async getScanResult(analysisId) {
        return this.request(`/api/scan-result/${analysisId}`);
    }

    async getUrlReputation(url) {
        return this.request('/api/url-reputation', {
            method: 'POST',
            body: JSON.stringify({ url }),
        });
    }

    // File Scanning methods
    async submitFileScan(file) {
        const formData = new FormData();
        formData.append('file', file);

        return this.request('/api/scan-file', {
            method: 'POST',
            body: formData,
            headers: {},
        });
    }
    async getFileScanResult(analysisId) {
        return this.request(`/api/file-scan-result/${analysisId}`);
    }
    async getFileReputation(fileHash) {
        return this.request('/api/file-reputation', {
            method: 'POST',
            body: JSON.stringify({ fileHash }),
        });
    }
}

export const apiService = new ApiService(API_URL);