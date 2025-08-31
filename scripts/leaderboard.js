/**
 * Leaderboard Module - High score management and localStorage operations
 * Handles score persistence, leaderboard display, and high score detection
 */

/**
 * Leaderboard configuration
 */
const LEADERBOARD_CONFIG = {
    maxScores: 10,              // Maximum scores per difficulty
    storageKey: 'snakeGameLeaderboard',
    difficulties: ['easy', 'medium', 'hard']
};

/**
 * Gets the leaderboard data from localStorage
 * @returns {Object} Leaderboard data organized by difficulty
 */
export function getLeaderboardData() {
    try {
        const data = localStorage.getItem(LEADERBOARD_CONFIG.storageKey);
        if (data) {
            return JSON.parse(data);
        }
    } catch (error) {
        console.error('Error reading leaderboard data:', error);
    }
    
    // Return empty leaderboard structure if no data or error
    return {
        easy: [],
        medium: [],
        hard: []
    };
}

/**
 * Saves leaderboard data to localStorage
 * @param {Object} leaderboardData - Leaderboard data to save
 */
export function saveLeaderboardData(leaderboardData) {
    try {
        localStorage.setItem(LEADERBOARD_CONFIG.storageKey, JSON.stringify(leaderboardData));
        return true;
    } catch (error) {
        console.error('Error saving leaderboard data:', error);
        return false;
    }
}

/**
 * Adds a new score to the leaderboard
 * @param {string} playerName - Player's name
 * @param {number} score - Player's score
 * @param {string} difficulty - Difficulty level
 * @returns {Object} Result object with success status and rank
 */
export function addScore(playerName, score, difficulty) {
    if (!playerName || score < 0 || !LEADERBOARD_CONFIG.difficulties.includes(difficulty)) {
        return { success: false, rank: null, message: 'Invalid input data' };
    }
    
    const leaderboard = getLeaderboardData();
    const difficultyScores = leaderboard[difficulty] || [];
    
    // Create new score entry
    const newScore = {
        name: playerName.trim().substring(0, 20), // Limit name length
        score: score,
        difficulty: difficulty,
        date: new Date().toISOString(),
        timestamp: Date.now()
    };
    
    // Add score and sort by score (descending)
    difficultyScores.push(newScore);
    difficultyScores.sort((a, b) => b.score - a.score);
    
    // Find the rank of the new score
    const rank = difficultyScores.findIndex(entry => 
        entry.timestamp === newScore.timestamp
    ) + 1;
    
    // Keep only top scores
    leaderboard[difficulty] = difficultyScores.slice(0, LEADERBOARD_CONFIG.maxScores);
    
    // Save updated leaderboard
    const saved = saveLeaderboardData(leaderboard);
    
    return {
        success: saved,
        rank: rank <= LEADERBOARD_CONFIG.maxScores ? rank : null,
        message: saved ? 'Score added successfully' : 'Failed to save score'
    };
}

/**
 * Checks if a score qualifies for the leaderboard
 * @param {number} score - Score to check
 * @param {string} difficulty - Difficulty level
 * @returns {boolean} True if score qualifies for leaderboard
 */
export function isHighScore(score, difficulty) {
    const leaderboard = getLeaderboardData();
    const difficultyScores = leaderboard[difficulty] || [];
    
    // If leaderboard isn't full, any score qualifies
    if (difficultyScores.length < LEADERBOARD_CONFIG.maxScores) {
        return true;
    }
    
    // Check if score beats the lowest score on the leaderboard
    const lowestScore = difficultyScores[difficultyScores.length - 1];
    return score > lowestScore.score;
}

/**
 * Gets the leaderboard for a specific difficulty
 * @param {string} difficulty - Difficulty level
 * @returns {Array} Array of score entries for the difficulty
 */
export function getLeaderboardForDifficulty(difficulty) {
    const leaderboard = getLeaderboardData();
    return leaderboard[difficulty] || [];
}

/**
 * Gets the top score for a specific difficulty
 * @param {string} difficulty - Difficulty level
 * @returns {Object|null} Top score entry or null if no scores
 */
export function getTopScore(difficulty) {
    const scores = getLeaderboardForDifficulty(difficulty);
    return scores.length > 0 ? scores[0] : null;
}

/**
 * Gets all leaderboards formatted for display
 * @returns {Object} Formatted leaderboard data
 */
export function getFormattedLeaderboards() {
    const leaderboard = getLeaderboardData();
    const formatted = {};
    
    LEADERBOARD_CONFIG.difficulties.forEach(difficulty => {
        formatted[difficulty] = {
            name: difficulty.charAt(0).toUpperCase() + difficulty.slice(1),
            scores: leaderboard[difficulty].map((entry, index) => ({
                rank: index + 1,
                name: entry.name,
                score: entry.score,
                date: new Date(entry.date).toLocaleDateString(),
                isRecent: Date.now() - entry.timestamp < 60000 // Recent if within 1 minute
            }))
        };
    });
    
    return formatted;
}

/**
 * Clears all leaderboard data
 * @returns {boolean} True if successfully cleared
 */
export function clearLeaderboard() {
    try {
        localStorage.removeItem(LEADERBOARD_CONFIG.storageKey);
        return true;
    } catch (error) {
        console.error('Error clearing leaderboard:', error);
        return false;
    }
}

/**
 * Gets leaderboard statistics
 * @returns {Object} Statistics about the leaderboard
 */
export function getLeaderboardStats() {
    const leaderboard = getLeaderboardData();
    const stats = {
        totalScores: 0,
        highestScore: 0,
        highestScoreDifficulty: null,
        averageScores: {}
    };
    
    LEADERBOARD_CONFIG.difficulties.forEach(difficulty => {
        const scores = leaderboard[difficulty] || [];
        stats.totalScores += scores.length;
        
        if (scores.length > 0) {
            const topScore = scores[0].score;
            if (topScore > stats.highestScore) {
                stats.highestScore = topScore;
                stats.highestScoreDifficulty = difficulty;
            }
            
            const average = scores.reduce((sum, entry) => sum + entry.score, 0) / scores.length;
            stats.averageScores[difficulty] = Math.round(average * 10) / 10;
        } else {
            stats.averageScores[difficulty] = 0;
        }
    });
    
    return stats;
}

/**
 * Exports leaderboard data as JSON string
 * @returns {string} JSON string of leaderboard data
 */
export function exportLeaderboard() {
    const leaderboard = getLeaderboardData();
    return JSON.stringify(leaderboard, null, 2);
}

/**
 * Imports leaderboard data from JSON string
 * @param {string} jsonData - JSON string of leaderboard data
 * @returns {boolean} True if successfully imported
 */
export function importLeaderboard(jsonData) {
    try {
        const data = JSON.parse(jsonData);
        
        // Validate structure
        if (!data || typeof data !== 'object') {
            return false;
        }
        
        // Ensure all difficulties exist
        LEADERBOARD_CONFIG.difficulties.forEach(difficulty => {
            if (!Array.isArray(data[difficulty])) {
                data[difficulty] = [];
            }
        });
        
        return saveLeaderboardData(data);
    } catch (error) {
        console.error('Error importing leaderboard:', error);
        return false;
    }
}

