/**
 * Input Handler Module - Keyboard event processing and direction queuing
 * Manages keyboard input, direction validation, and input queuing system
 */

/**
 * Creates an input handler for the game
 * @param {Function} onDirectionChange - Callback function for direction changes
 * @param {Function} onRestart - Callback function for restart action
 * @returns {Object} Input handler object with control methods
 */
export function createInputHandler(onDirectionChange, onRestart) {
    let isActive = true;
    
    // Key mappings for direction controls
    const keyMappings = {
        // Arrow keys
        'ArrowUp': 'up',
        'ArrowDown': 'down',
        'ArrowLeft': 'left',
        'ArrowRight': 'right',
        
        // WASD keys
        'KeyW': 'up',
        'KeyS': 'down',
        'KeyA': 'left',
        'KeyD': 'right',
        
        // Alternative lowercase (in case of different keyboard layouts)
        'w': 'up',
        's': 'down',
        'a': 'left',
        'd': 'right'
    };
    
    /**
     * Handles keydown events
     * @param {KeyboardEvent} event - The keyboard event
     */
    function handleKeyDown(event) {
        if (!isActive) {
            return;
        }
        
        // Get the direction from key mapping
        const direction = keyMappings[event.code] || keyMappings[event.key];
        
        if (direction) {
            // Prevent default behavior for game keys
            event.preventDefault();
            
            // Call the direction change callback
            onDirectionChange(direction);
        }
        
        // Handle restart key (Space or Enter)
        if (event.code === 'Space' || event.code === 'Enter') {
            event.preventDefault();
            onRestart();
        }
    }
    
    /**
     * Handles keyup events (for potential future use)
     * @param {KeyboardEvent} event - The keyboard event
     */
    function handleKeyUp(event) {
        // Currently not used, but available for future enhancements
        // Could be used for features like pause/unpause
    }
    
    /**
     * Activates input handling
     */
    function activate() {
        isActive = true;
    }
    
    /**
     * Deactivates input handling (useful during game over)
     */
    function deactivate() {
        isActive = false;
    }
    
    /**
     * Initializes event listeners
     */
    function init() {
        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('keyup', handleKeyUp);
        
        // Ensure canvas can receive focus for keyboard events
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
            canvas.addEventListener('click', () => {
                canvas.focus();
            });
            
            // Focus canvas initially
            canvas.focus();
        }
        
        // Handle restart button click
        const restartButton = document.getElementById('restartButton');
        if (restartButton) {
            restartButton.addEventListener('click', (event) => {
                event.preventDefault();
                onRestart();
            });
        }
    }
    
    /**
     * Removes event listeners (cleanup)
     */
    function destroy() {
        document.removeEventListener('keydown', handleKeyDown);
        document.removeEventListener('keyup', handleKeyUp);
        
        const restartButton = document.getElementById('restartButton');
        if (restartButton) {
            restartButton.removeEventListener('click', onRestart);
        }
    }
    
    /**
     * Gets help text for controls
     * @returns {string} Help text describing available controls
     */
    function getControlsHelp() {
        return 'Use arrow keys or WASD to control the snake. Press Space or Enter to restart.';
    }
    
    /**
     * Checks if a key is a valid game control
     * @param {string} key - The key code or key value
     * @returns {boolean} True if the key is a valid control
     */
    function isValidGameKey(key) {
        return keyMappings.hasOwnProperty(key) || 
               key === 'Space' || 
               key === 'Enter';
    }
    
    // Return public API
    return {
        init,
        destroy,
        activate,
        deactivate,
        getControlsHelp,
        isValidGameKey
    };
}

/**
 * Creates a simple input queue for buffering rapid key presses
 * @param {number} maxSize - Maximum queue size
 * @returns {Object} Queue object with enqueue/dequeue methods
 */
export function createInputQueue(maxSize = 2) {
    let queue = [];
    
    /**
     * Adds a direction to the queue
     * @param {string} direction - Direction to add
     */
    function enqueue(direction) {
        // Avoid duplicate consecutive directions
        if (queue.length === 0 || queue[queue.length - 1] !== direction) {
            queue.push(direction);
            
            // Limit queue size
            if (queue.length > maxSize) {
                queue.shift();
            }
        }
    }
    
    /**
     * Removes and returns the next direction from queue
     * @returns {string|null} Next direction or null if queue is empty
     */
    function dequeue() {
        return queue.shift() || null;
    }
    
    /**
     * Peeks at the next direction without removing it
     * @returns {string|null} Next direction or null if queue is empty
     */
    function peek() {
        return queue[0] || null;
    }
    
    /**
     * Clears the queue
     */
    function clear() {
        queue = [];
    }
    
    /**
     * Gets current queue size
     * @returns {number} Number of items in queue
     */
    function size() {
        return queue.length;
    }
    
    /**
     * Checks if queue is empty
     * @returns {boolean} True if queue is empty
     */
    function isEmpty() {
        return queue.length === 0;
    }
    
    return {
        enqueue,
        dequeue,
        peek,
        clear,
        size,
        isEmpty
    };
}
