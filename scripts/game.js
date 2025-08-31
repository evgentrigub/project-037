/**
 * Game Engine Module - Core game logic and state management
 * Handles snake movement, collision detection, scoring, and game flow
 */

/**
 * Difficulty settings for the game
 */
export const DIFFICULTY_SETTINGS = {
    easy: { interval: 200, name: 'Easy' },
    medium: { interval: 150, name: 'Medium' },
    hard: { interval: 100, name: 'Hard' }
};

/**
 * Creates initial game state
 * @param {string} difficulty - Difficulty level ('easy', 'medium', 'hard')
 * @returns {Object} Initial game state object
 */
export function createInitialState(difficulty = 'medium') {
    const gridSize = 20;
    const center = Math.floor(gridSize / 2);
    
    return {
        snake: [
            { x: center, y: center },      // Head
            { x: center - 1, y: center },  // Body segment 1
            { x: center - 2, y: center }   // Body segment 2 (tail)
        ],
        food: generateFoodPosition([], gridSize),
        direction: 'right',
        nextDirection: 'right',
        score: 0,
        gameOver: false,
        gridSize: gridSize,
        difficulty: difficulty,
        tickInterval: DIFFICULTY_SETTINGS[difficulty].interval
    };
}

/**
 * Generates a random food position that doesn't overlap with snake
 * @param {Array} snake - Array of snake segment positions
 * @param {number} gridSize - Size of the game grid
 * @returns {Object} Food position {x, y}
 */
export function generateFoodPosition(snake, gridSize) {
    let food;
    let validPosition = false;
    
    while (!validPosition) {
        food = {
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
        };
        
        // Check if food position overlaps with snake
        validPosition = !snake.some(segment => 
            segment.x === food.x && segment.y === food.y
        );
    }
    
    return food;
}

/**
 * Updates game state for one game tick
 * @param {Object} gameState - Current game state
 * @returns {Object} Updated game state
 */
export function updateGameState(gameState) {
    if (gameState.gameOver) {
        return gameState;
    }
    
    // Update direction from queued input
    const newState = { ...gameState };
    newState.direction = gameState.nextDirection;
    
    // Calculate new head position
    const head = { ...newState.snake[0] };
    
    switch (newState.direction) {
        case 'up':
            head.y -= 1;
            break;
        case 'down':
            head.y += 1;
            break;
        case 'left':
            head.x -= 1;
            break;
        case 'right':
            head.x += 1;
            break;
    }
    
    // Check wall collision
    if (head.x < 0 || head.x >= newState.gridSize || 
        head.y < 0 || head.y >= newState.gridSize) {
        newState.gameOver = true;
        return newState;
    }
    
    // Check self collision
    if (newState.snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        newState.gameOver = true;
        return newState;
    }
    
    // Add new head to snake
    newState.snake = [head, ...newState.snake];
    
    // Check food collision
    if (head.x === newState.food.x && head.y === newState.food.y) {
        // Food eaten - grow snake and increase score
        newState.score += 1;
        newState.food = generateFoodPosition(newState.snake, newState.gridSize);
    } else {
        // No food eaten - remove tail to maintain snake length
        newState.snake.pop();
    }
    
    return newState;
}

/**
 * Validates and queues a direction change
 * @param {Object} gameState - Current game state
 * @param {string} newDirection - Requested new direction
 * @returns {Object} Updated game state with new direction queued
 */
export function queueDirectionChange(gameState, newDirection) {
    if (gameState.gameOver) {
        return gameState;
    }
    
    // Prevent 180-degree reversals
    const opposites = {
        'up': 'down',
        'down': 'up',
        'left': 'right',
        'right': 'left'
    };
    
    if (opposites[gameState.direction] === newDirection) {
        return gameState; // Invalid direction change
    }
    
    return {
        ...gameState,
        nextDirection: newDirection
    };
}

/**
 * Resets game to initial state
 * @param {string} difficulty - Difficulty level to reset to
 * @returns {Object} Fresh initial game state
 */
export function resetGame(difficulty = 'medium') {
    return createInitialState(difficulty);
}

/**
 * Changes the difficulty of the current game
 * @param {Object} gameState - Current game state
 * @param {string} newDifficulty - New difficulty level
 * @returns {Object} Updated game state with new difficulty
 */
export function changeDifficulty(gameState, newDifficulty) {
    if (!DIFFICULTY_SETTINGS[newDifficulty]) {
        return gameState; // Invalid difficulty, return unchanged
    }
    
    return {
        ...gameState,
        difficulty: newDifficulty,
        tickInterval: DIFFICULTY_SETTINGS[newDifficulty].interval
    };
}

/**
 * Gets the current difficulty settings
 * @param {Object} gameState - Current game state
 * @returns {Object} Difficulty settings object
 */
export function getDifficultySettings(gameState) {
    return DIFFICULTY_SETTINGS[gameState.difficulty] || DIFFICULTY_SETTINGS.medium;
}

/**
 * Checks if the game is over
 * @param {Object} gameState - Current game state
 * @returns {boolean} True if game is over
 */
export function isGameOver(gameState) {
    return gameState.gameOver;
}

/**
 * Gets current score
 * @param {Object} gameState - Current game state
 * @returns {number} Current score
 */
export function getScore(gameState) {
    return gameState.score;
}
