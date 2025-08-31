# Project Brief: Browser-based Snake Game (MVP)

## Overview
A minimal, fully playable Snake game designed for modern browsers. The project focuses on delivering essential Snake game functionality without optional enhancements, creating a clean and responsive gaming experience that works across major browsers.

## Core Requirements
- **Game Initialization**: Snake of length 3 appears centered on a 20×20 grid with one food item at random empty cell
- **Core Game Loop**: Game updates every 150ms with movement, collision detection, and state rendering
- **Controls & Direction**: Arrow keys and/or WASD change direction with 180° reversal prevention
- **Collision Detection**: Wall hits and self-collision trigger immediate game over
- **Scoring System**: Real-time score display showing number of food items eaten
- **Restart Functionality**: Reset game to initial state without page reload
- **Browser Compatibility**: Support latest two major versions of Chrome, Firefox, Edge, and Safari

## Goals
- **Simplicity**: Deliver only essential features for a functional Snake game
- **Performance**: Smooth gameplay with consistent 150ms update intervals
- **Accessibility**: Keyboard navigation and minimal ARIA labels for interactive elements
- **Responsiveness**: Canvas scales to fit viewport while preserving cell aspect ratio
- **Code Quality**: ES6+ modules with separated game logic and rendering, inline documentation

## Project Scope

### In Scope
- Basic Snake game mechanics (movement, growth, collision)
- Simple scoring system
- Game over and restart functionality
- Keyboard controls (arrows/WASD)
- Canvas-based rendering
- Cross-browser compatibility for major browsers

### Recently Added Features
- **Multiple Difficulty Levels**: Easy (200ms), Medium (150ms), Hard (100ms) with live switching ✅
- **Leaderboard System**: High score persistence with localStorage, separate boards per difficulty ✅

### Out of Scope
- Sound effects or music
- Advanced graphics or animations
- Mobile touch controls
- Multiplayer functionality
- Power-ups or special items
- Custom themes or skins
