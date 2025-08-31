/**
 * Renderer Module - Canvas drawing and visual presentation
 * Handles all visual rendering including snake, food, grid, and UI updates
 */

/**
 * Initializes the canvas and sets up rendering context
 * @param {HTMLCanvasElement} canvas - The game canvas element
 * @returns {Object} Renderer object with drawing methods
 */
export function createRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    
    // Set canvas size and scaling
    const canvasSize = 400;
    canvas.width = canvasSize;
    canvas.height = canvasSize;
    
    /**
     * Calculates cell size based on grid dimensions
     * @param {number} gridSize - Number of cells per row/column
     * @returns {number} Size of each cell in pixels
     */
    function getCellSize(gridSize) {
        return canvasSize / gridSize;
    }
    
    /**
     * Clears the entire canvas
     */
    function clearCanvas() {
        ctx.fillStyle = '#2d2d2d';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    
    /**
     * Draws the game grid (optional - for visual clarity)
     * @param {number} gridSize - Number of cells per row/column
     */
    function drawGrid(gridSize) {
        const cellSize = getCellSize(gridSize);
        
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 1;
        
        // Draw vertical lines
        for (let x = 0; x <= gridSize; x++) {
            const xPos = x * cellSize;
            ctx.beginPath();
            ctx.moveTo(xPos, 0);
            ctx.lineTo(xPos, canvas.height);
            ctx.stroke();
        }
        
        // Draw horizontal lines
        for (let y = 0; y <= gridSize; y++) {
            const yPos = y * cellSize;
            ctx.beginPath();
            ctx.moveTo(0, yPos);
            ctx.lineTo(canvas.width, yPos);
            ctx.stroke();
        }
    }
    
    /**
     * Draws a single cell at the specified grid position
     * @param {number} x - Grid x coordinate
     * @param {number} y - Grid y coordinate
     * @param {string} color - Fill color for the cell
     * @param {number} gridSize - Number of cells per row/column
     * @param {boolean} isHead - Whether this is the snake head (for special styling)
     */
    function drawCell(x, y, color, gridSize, isHead = false) {
        const cellSize = getCellSize(gridSize);
        const pixelX = x * cellSize;
        const pixelY = y * cellSize;
        
        ctx.fillStyle = color;
        
        if (isHead) {
            // Draw snake head with rounded corners and eyes
            ctx.beginPath();
            ctx.roundRect(pixelX + 1, pixelY + 1, cellSize - 2, cellSize - 2, 4);
            ctx.fill();
            
            // Draw eyes
            ctx.fillStyle = '#000000';
            const eyeSize = cellSize * 0.15;
            const eyeOffset = cellSize * 0.25;
            
            ctx.beginPath();
            ctx.arc(pixelX + eyeOffset, pixelY + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.beginPath();
            ctx.arc(pixelX + cellSize - eyeOffset, pixelY + eyeOffset, eyeSize, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // Draw regular cell with slight border
            ctx.fillRect(pixelX + 1, pixelY + 1, cellSize - 2, cellSize - 2);
        }
    }
    
    /**
     * Draws the snake on the canvas
     * @param {Array} snake - Array of snake segment positions
     * @param {number} gridSize - Number of cells per row/column
     */
    function drawSnake(snake, gridSize) {
        snake.forEach((segment, index) => {
            const isHead = index === 0;
            const color = isHead ? '#4CAF50' : '#81C784';
            drawCell(segment.x, segment.y, color, gridSize, isHead);
        });
    }
    
    /**
     * Draws the food item on the canvas
     * @param {Object} food - Food position {x, y}
     * @param {number} gridSize - Number of cells per row/column
     */
    function drawFood(food, gridSize) {
        const cellSize = getCellSize(gridSize);
        const pixelX = food.x * cellSize;
        const pixelY = food.y * cellSize;
        const centerX = pixelX + cellSize / 2;
        const centerY = pixelY + cellSize / 2;
        const radius = (cellSize - 4) / 2;
        
        // Draw food as a circle with gradient
        const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(1, '#ff4757');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();
        
        // Add highlight
        ctx.fillStyle = '#ffaaaa';
        ctx.beginPath();
        ctx.arc(centerX - radius * 0.3, centerY - radius * 0.3, radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    /**
     * Renders the complete game state
     * @param {Object} gameState - Current game state
     */
    function render(gameState) {
        clearCanvas();
        drawGrid(gameState.gridSize);
        drawSnake(gameState.snake, gameState.gridSize);
        drawFood(gameState.food, gameState.gridSize);
    }
    
    /**
     * Updates the score display in the DOM
     * @param {number} score - Current score
     */
    function updateScore(score) {
        const scoreElement = document.getElementById('score');
        if (scoreElement) {
            scoreElement.textContent = score;
        }
    }
    
    /**
     * Shows the game over overlay
     * @param {number} finalScore - Final score to display
     */
    function showGameOver(finalScore) {
        const overlay = document.getElementById('gameOverlay');
        const finalScoreElement = document.getElementById('finalScore');
        
        if (overlay && finalScoreElement) {
            finalScoreElement.textContent = finalScore;
            overlay.classList.remove('hidden');
            
            // Focus the restart button for accessibility
            const restartButton = document.getElementById('restartButton');
            if (restartButton) {
                setTimeout(() => restartButton.focus(), 100);
            }
        }
    }
    
    /**
     * Hides the game over overlay
     */
    function hideGameOver() {
        const overlay = document.getElementById('gameOverlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }
    }
    
    // Return public API
    return {
        render,
        updateScore,
        showGameOver,
        hideGameOver,
        clearCanvas
    };
}
