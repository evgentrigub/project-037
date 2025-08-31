/**
 * Main Controller - Application entry point and module coordination
 * Initializes all modules, manages game loop, and coordinates interactions
 */

import { 
    createInitialState, 
    updateGameState, 
    queueDirectionChange, 
    resetGame, 
    isGameOver, 
    getScore,
    changeDifficulty,
    getDifficultySettings,
    DIFFICULTY_SETTINGS
} from './game.js';

import { createRenderer } from './renderer.js';
import { createInputHandler, createInputQueue } from './input.js';
import { 
    addScore, 
    isHighScore, 
    getFormattedLeaderboards,
    clearLeaderboard
} from './leaderboard.js';

/**
 * Main game controller class
 */
class SnakeGame {
    constructor() {
        this.gameState = null;
        this.renderer = null;
        this.inputHandler = null;
        this.inputQueue = null;
        this.gameLoop = null;
        this.isRunning = false;
        this.currentDifficulty = 'medium';
        this.isAwaitingScoreSubmission = false;
        
        // Game timing (will be set based on difficulty)
        this.tickInterval = 150;
    }
    
    /**
     * Initializes the game
     */
    init() {
        try {
            // Get canvas element
            const canvas = document.getElementById('gameCanvas');
            if (!canvas) {
                throw new Error('Canvas element not found');
            }
            
            // Get initial difficulty from UI
            const difficultySelect = document.getElementById('difficulty');
            this.currentDifficulty = difficultySelect ? difficultySelect.value : 'medium';
            
            // Initialize game state with difficulty
            this.gameState = createInitialState(this.currentDifficulty);
            this.tickInterval = this.gameState.tickInterval;
            
            // Initialize renderer
            this.renderer = createRenderer(canvas);
            
            // Initialize input queue
            this.inputQueue = createInputQueue(2);
            
            // Initialize input handler with callbacks
            this.inputHandler = createInputHandler(
                (direction) => this.handleDirectionChange(direction),
                () => this.handleRestart()
            );
            
            // Set up input handling
            this.inputHandler.init();
            
            // Set up difficulty change handler
            this.setupDifficultyHandler();
            
            // Set up leaderboard handlers
            this.setupLeaderboardHandlers();
            
            // Initial render
            this.render();
            
            // Start game loop
            this.start();
            
            console.log('Snake Game initialized successfully');
            
        } catch (error) {
            console.error('Failed to initialize game:', error);
            this.showError('Failed to initialize game. Please refresh the page.');
        }
    }
    
    /**
     * Starts the game loop
     */
    start() {
        if (this.isRunning) {
            return;
        }
        
        this.isRunning = true;
        this.inputHandler.activate();
        
        this.gameLoop = setInterval(() => {
            this.tick();
        }, this.tickInterval);
        
        console.log('Game started');
    }
    
    /**
     * Stops the game loop
     */
    stop() {
        if (!this.isRunning) {
            return;
        }
        
        this.isRunning = false;
        this.inputHandler.deactivate();
        
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        
        console.log('Game stopped');
    }
    
    /**
     * Executes one game tick
     */
    tick() {
        try {
            // Process queued input
            if (!this.inputQueue.isEmpty()) {
                const nextDirection = this.inputQueue.dequeue();
                this.gameState = queueDirectionChange(this.gameState, nextDirection);
            }
            
            // Update game state
            this.gameState = updateGameState(this.gameState);
            
            // Render current state
            this.render();
            
            // Check for game over
            if (isGameOver(this.gameState)) {
                this.handleGameOver();
            }
            
        } catch (error) {
            console.error('Error during game tick:', error);
            this.stop();
            this.showError('Game error occurred. Please restart.');
        }
    }
    
    /**
     * Renders the current game state
     */
    render() {
        if (!this.renderer || !this.gameState) {
            return;
        }
        
        try {
            // Render game visuals
            this.renderer.render(this.gameState);
            
            // Update score display
            this.renderer.updateScore(getScore(this.gameState));
            
        } catch (error) {
            console.error('Error during rendering:', error);
        }
    }
    
    /**
     * Handles direction change input
     * @param {string} direction - New direction
     */
    handleDirectionChange(direction) {
        if (!this.gameState || isGameOver(this.gameState)) {
            return;
        }
        
        // Add to input queue for processing on next tick
        this.inputQueue.enqueue(direction);
    }
    
    /**
     * Handles game restart
     */
    handleRestart() {
        try {
            // Stop current game
            this.stop();
            
            // Reset game state with current difficulty
            this.gameState = resetGame(this.currentDifficulty);
            this.tickInterval = this.gameState.tickInterval;
            
            // Clear input queue
            this.inputQueue.clear();
            
            // Hide game over overlay
            this.renderer.hideGameOver();
            
            // Render initial state
            this.render();
            
            // Restart game loop
            this.start();
            
            // Focus canvas for keyboard input
            const canvas = document.getElementById('gameCanvas');
            if (canvas) {
                canvas.focus();
            }
            
            console.log(`Game restarted on ${DIFFICULTY_SETTINGS[this.currentDifficulty].name} difficulty`);
            
        } catch (error) {
            console.error('Error during restart:', error);
            this.showError('Failed to restart game. Please refresh the page.');
        }
    }
    
    /**
     * Handles game over state
     */
    handleGameOver() {
        try {
            // Stop game loop
            this.stop();
            
            const finalScore = getScore(this.gameState);
            
            // Check if it's a high score
            if (isHighScore(finalScore, this.currentDifficulty)) {
                this.showHighScoreInput(finalScore);
            } else {
                this.showRegularGameOver(finalScore);
            }
            
            console.log(`Game Over! Final Score: ${finalScore}`);
            
        } catch (error) {
            console.error('Error handling game over:', error);
        }
    }
    
    /**
     * Shows high score input interface
     * @param {number} finalScore - The final score achieved
     */
    showHighScoreInput(finalScore) {
        this.isAwaitingScoreSubmission = true;
        
        // Show game over overlay
        this.renderer.showGameOver(finalScore);
        
        // Show high score section
        const highScoreSection = document.getElementById('highScoreSection');
        if (highScoreSection) {
            highScoreSection.classList.remove('hidden');
            
            // Focus the name input
            const nameInput = document.getElementById('playerName');
            if (nameInput) {
                setTimeout(() => nameInput.focus(), 100);
            }
        }
    }
    
    /**
     * Shows regular game over interface
     * @param {number} finalScore - The final score achieved
     */
    showRegularGameOver(finalScore) {
        this.isAwaitingScoreSubmission = false;
        
        // Show game over overlay
        this.renderer.showGameOver(finalScore);
        
        // Hide high score section
        const highScoreSection = document.getElementById('highScoreSection');
        if (highScoreSection) {
            highScoreSection.classList.add('hidden');
        }
    }
    
    /**
     * Shows error message to user
     * @param {string} message - Error message to display
     */
    showError(message) {
        // Simple error display - could be enhanced with proper UI
        alert(message);
    }
    
    /**
     * Cleanup method for proper shutdown
     */
    destroy() {
        try {
            this.stop();
            
            if (this.inputHandler) {
                this.inputHandler.destroy();
            }
            
            console.log('Game destroyed');
            
        } catch (error) {
            console.error('Error during cleanup:', error);
        }
    }
    
    /**
     * Sets up difficulty change handler
     */
    setupDifficultyHandler() {
        const difficultySelect = document.getElementById('difficulty');
        if (difficultySelect) {
            difficultySelect.addEventListener('change', (event) => {
                this.handleDifficultyChange(event.target.value);
            });
        }
    }
    
    /**
     * Handles difficulty change
     * @param {string} newDifficulty - New difficulty level
     */
    handleDifficultyChange(newDifficulty) {
        try {
            const wasRunning = this.isRunning;
            
            // Stop current game loop
            if (wasRunning) {
                this.stop();
            }
            
            // Update difficulty
            this.currentDifficulty = newDifficulty;
            this.gameState = changeDifficulty(this.gameState, newDifficulty);
            this.tickInterval = this.gameState.tickInterval;
            
            // Restart game loop with new timing if it was running
            if (wasRunning && !isGameOver(this.gameState)) {
                this.start();
            }
            
            console.log(`Difficulty changed to ${DIFFICULTY_SETTINGS[newDifficulty].name} (${this.tickInterval}ms)`);
            
        } catch (error) {
            console.error('Error changing difficulty:', error);
        }
    }
    
    /**
     * Gets current game statistics
     * @returns {Object} Game statistics
     */
    getStats() {
        if (!this.gameState) {
            return null;
        }
        
        return {
            score: getScore(this.gameState),
            snakeLength: this.gameState.snake.length,
            isGameOver: isGameOver(this.gameState),
            isRunning: this.isRunning,
            difficulty: this.currentDifficulty,
            tickInterval: this.tickInterval
        };
    }
    
    /**
     * Sets up leaderboard event handlers
     */
    setupLeaderboardHandlers() {
        // Leaderboard button in header
        const leaderboardButton = document.getElementById('leaderboardButton');
        if (leaderboardButton) {
            leaderboardButton.addEventListener('click', () => {
                this.showLeaderboard();
            });
        }
        
        // View leaderboard button in game over screen
        const viewLeaderboardButton = document.getElementById('viewLeaderboardButton');
        if (viewLeaderboardButton) {
            viewLeaderboardButton.addEventListener('click', () => {
                this.showLeaderboard();
            });
        }
        
        // Submit score button
        const submitScoreButton = document.getElementById('submitScore');
        if (submitScoreButton) {
            submitScoreButton.addEventListener('click', () => {
                this.submitHighScore();
            });
        }
        
        // Name input enter key
        const nameInput = document.getElementById('playerName');
        if (nameInput) {
            nameInput.addEventListener('keypress', (event) => {
                if (event.key === 'Enter') {
                    this.submitHighScore();
                }
            });
        }
        
        // Close leaderboard button
        const closeLeaderboard = document.getElementById('closeLeaderboard');
        if (closeLeaderboard) {
            closeLeaderboard.addEventListener('click', () => {
                this.hideLeaderboard();
            });
        }
        
        // Clear leaderboard button
        const clearLeaderboardButton = document.getElementById('clearLeaderboard');
        if (clearLeaderboardButton) {
            clearLeaderboardButton.addEventListener('click', () => {
                this.clearLeaderboardData();
            });
        }
        
        // Difficulty tabs in leaderboard
        const difficultyTabs = document.querySelectorAll('.difficulty-tab');
        difficultyTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchLeaderboardTab(tab.dataset.difficulty);
            });
        });
        
        // Close leaderboard when clicking outside
        const leaderboardModal = document.getElementById('leaderboardModal');
        if (leaderboardModal) {
            leaderboardModal.addEventListener('click', (event) => {
                if (event.target === leaderboardModal) {
                    this.hideLeaderboard();
                }
            });
        }
    }
    
    /**
     * Submits high score to leaderboard
     */
    submitHighScore() {
        const nameInput = document.getElementById('playerName');
        const playerName = nameInput ? nameInput.value.trim() : '';
        
        if (!playerName) {
            alert('Please enter your name!');
            if (nameInput) nameInput.focus();
            return;
        }
        
        const finalScore = getScore(this.gameState);
        const result = addScore(playerName, finalScore, this.currentDifficulty);
        
        if (result.success) {
            // Hide high score input
            const highScoreSection = document.getElementById('highScoreSection');
            if (highScoreSection) {
                highScoreSection.classList.add('hidden');
            }
            
            // Clear input
            if (nameInput) nameInput.value = '';
            
            // Show success message
            if (result.rank) {
                alert(`Congratulations! You ranked #${result.rank} on the ${DIFFICULTY_SETTINGS[this.currentDifficulty].name} leaderboard!`);
            }
            
            this.isAwaitingScoreSubmission = false;
        } else {
            alert('Failed to save score. Please try again.');
        }
    }
    
    /**
     * Shows the leaderboard modal
     */
    showLeaderboard() {
        const modal = document.getElementById('leaderboardModal');
        if (modal) {
            modal.classList.remove('hidden');
            this.updateLeaderboardDisplay();
        }
    }
    
    /**
     * Hides the leaderboard modal
     */
    hideLeaderboard() {
        const modal = document.getElementById('leaderboardModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }
    
    /**
     * Updates the leaderboard display with current data
     */
    updateLeaderboardDisplay() {
        const leaderboards = getFormattedLeaderboards();
        
        Object.keys(leaderboards).forEach(difficulty => {
            const listElement = document.getElementById(`leaderboard-${difficulty}`);
            if (listElement) {
                const scores = leaderboards[difficulty].scores;
                
                if (scores.length === 0) {
                    listElement.innerHTML = '<div class="no-scores">No scores yet. Be the first!</div>';
                } else {
                    listElement.innerHTML = scores.map(score => `
                        <div class="score-entry ${score.isRecent ? 'recent' : ''}">
                            <span class="score-rank">#${score.rank}</span>
                            <span class="score-name">${score.name}</span>
                            <span class="score-points">${score.score}</span>
                            <span class="score-date">${score.date}</span>
                        </div>
                    `).join('');
                }
            }
        });
    }
    
    /**
     * Switches active tab in leaderboard
     * @param {string} difficulty - Difficulty to switch to
     */
    switchLeaderboardTab(difficulty) {
        // Update tab buttons
        document.querySelectorAll('.difficulty-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.difficulty === difficulty);
        });
        
        // Update leaderboard lists
        document.querySelectorAll('.leaderboard-list').forEach(list => {
            list.classList.toggle('active', list.id === `leaderboard-${difficulty}`);
        });
    }
    
    /**
     * Clears all leaderboard data
     */
    clearLeaderboardData() {
        if (confirm('Are you sure you want to clear all leaderboard data? This cannot be undone.')) {
            if (clearLeaderboard()) {
                this.updateLeaderboardDisplay();
                alert('Leaderboard cleared successfully!');
            } else {
                alert('Failed to clear leaderboard.');
            }
        }
    }
}

/**
 * Initialize game when DOM is ready
 */
function initializeGame() {
    // Check for required browser features
    if (!document.getElementById || !document.addEventListener) {
        console.error('Browser not supported - missing required DOM features');
        return;
    }
    
    const canvas = document.getElementById('gameCanvas');
    if (!canvas || !canvas.getContext) {
        console.error('Canvas not supported');
        return;
    }
    
    // Create and initialize game
    const game = new SnakeGame();
    game.init();
    
    // Make game available globally for debugging
    window.snakeGame = game;
    
    // Handle page unload cleanup
    window.addEventListener('beforeunload', () => {
        game.destroy();
    });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeGame);
} else {
    // DOM already loaded
    initializeGame();
}
