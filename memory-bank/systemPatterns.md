# System Patterns: Browser-based Snake Game (MVP)

## System Architecture ✅ **SUCCESSFULLY IMPLEMENTED**

### Modular Design
The game follows a clean separation of concerns with five main modules:
- **Game Engine** (`game.js`): Core game logic, state management, and collision detection ✅
- **Renderer** (`renderer.js`): Canvas drawing and visual presentation ✅
- **Input Handler** (`input.js`): Keyboard event processing and direction queuing ✅
- **Leaderboard** (`leaderboard.js`): High score management and localStorage operations ✅
- **Main Controller** (`main.js`): Module coordination and game loop management ✅

### Data Flow Pattern
```
Input Events → Input Handler → Game Engine → Renderer → Canvas Display
     ↑                                ↓
     └─────── Game Loop Timer ←───────┘
```

## Key Technical Decisions

### Game Loop Implementation ✅ **ENHANCED WITH DIFFICULTY**
- **Configurable Time Step**: Variable intervals (100ms-200ms) based on difficulty setting ✅
- **Dynamic Timing**: Game loop can be restarted with new intervals during gameplay ✅
- **State-based Updates**: Each tick processes input, updates state, then renders ✅
- **Separation of Logic and Rendering**: Game state calculations independent of visual updates ✅

### State Management Pattern ✅ **IMPLEMENTED & ENHANCED**
- **Single Source of Truth**: One game state object containing all necessary data ✅
- **Immutable Updates**: State changes create new state objects rather than mutations ✅
- **Dynamic Configuration**: Difficulty settings can be changed during gameplay ✅
- **State Structure** (current implementation):
  ```javascript
  gameState = {
    snake: [{x, y}, ...],        // Array of snake segments
    food: {x, y},                // Food position
    direction: 'right',          // Current movement direction
    nextDirection: 'right',      // Queued direction change
    score: 0,                    // Current score
    gameOver: false,             // Game over flag
    gridSize: 20,                // Grid dimensions
    difficulty: 'medium',        // Current difficulty level
    tickInterval: 150            // Current game speed in milliseconds
  }
  ```

### Leaderboard Data Pattern ✅ **IMPLEMENTED**
- **localStorage Persistence**: High scores stored in browser localStorage ✅
- **Difficulty Separation**: Separate leaderboards for each difficulty level ✅
- **Data Structure**:
  ```javascript
  leaderboardData = {
    easy: [{ name, score, difficulty, date, timestamp }, ...],
    medium: [{ name, score, difficulty, date, timestamp }, ...],
    hard: [{ name, score, difficulty, date, timestamp }, ...]
  }
  ```

### Input Handling Strategy
- **Event Queuing**: Buffer direction changes to prevent missed inputs during rapid key presses
- **Direction Validation**: Prevent 180° reversals by checking against current direction
- **Key Mapping**: Support both arrow keys and WASD for accessibility

## Design Patterns in Use

### Module Pattern
- **ES6 Modules**: Each component is a separate module with explicit imports/exports
- **Public API**: Each module exposes only necessary functions and hides implementation details
- **Dependency Injection**: Modules receive dependencies rather than creating them internally

### Observer Pattern (Simplified)
- **Event-driven Updates**: Input events trigger state changes which trigger rendering
- **Loose Coupling**: Input handler doesn't directly call renderer; game engine coordinates

### State Pattern
- **Game States**: Clear distinction between playing, game over, and paused states
- **State Transitions**: Well-defined rules for moving between states
- **State-specific Behavior**: Different input handling and rendering based on current state

## Component Relationships

### Core Components
1. **Main Controller** (`main.js`)
   - Initializes all modules
   - Starts game loop
   - Coordinates module interactions

2. **Game Engine** (`game.js`)
   - Manages game state
   - Processes game logic
   - Handles collision detection
   - Controls game flow

3. **Renderer** (`renderer.js`)
   - Canvas management
   - Drawing operations
   - Visual state representation
   - Responsive scaling

4. **Input Handler** (`input.js`)
   - Keyboard event listeners
   - Direction change validation
   - Input queuing system

### Interaction Flow
- Main controller initializes all components
- Input handler captures keyboard events and queues direction changes
- Game engine processes queued inputs and updates game state
- Renderer draws current state to canvas
- Game loop repeats at 150ms intervals

## Critical Implementation Paths

### Game Initialization Path
1. Canvas setup and sizing
2. Initial game state creation
3. Event listener registration
4. First food placement
5. Game loop start

### Game Update Path (per tick)
1. Process queued input
2. Move snake head
3. Check wall collision
4. Check self collision
5. Check food collision
6. Update score if needed
7. Spawn new food if needed
8. Render updated state

### Collision Detection Path
- **Wall Collision**: Check if head position exceeds grid boundaries
- **Self Collision**: Check if head position matches any body segment position
- **Food Collision**: Check if head position matches food position

### Game Over Path
1. Set gameOver flag
2. Stop accepting input
3. Display game over overlay
4. Show final score
5. Enable restart button

### Restart Path
1. Reset game state to initial values
2. Clear input queue
3. Generate new food position
4. Resume game loop
5. Re-enable input handling
