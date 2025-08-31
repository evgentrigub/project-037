# 🐍 Snake Game MVP

A modern, browser-based Snake game with multiple difficulty levels and persistent leaderboards. Built with vanilla JavaScript and featuring a clean, responsive design.

## ✨ Features

- **🎮 Classic Snake Gameplay** - Smooth movement, collision detection, and food consumption
- **⚡ Multiple Difficulty Levels** - Easy (200ms), Medium (150ms), Hard (100ms) with live switching
- **🏆 Persistent Leaderboards** - Top 10 high scores saved locally for each difficulty
- **🎨 Modern UI** - Dark theme with responsive design and accessibility features
- **⌨️ Keyboard Controls** - Arrow keys or WASD support
- **🌐 Cross-Browser Compatible** - Works on Chrome, Firefox, Safari, and Edge

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd snake-game-mvp
   ```

2. **Start a local server** (recommended)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Python 2
   python -m SimpleHTTPServer 8000
   
   # Using Node.js
   npx serve .
   ```

3. **Open in browser**
   ```
   http://localhost:8000
   ```

## 🎯 How to Play

- Use **Arrow Keys** or **WASD** to control the snake
- Eat food to grow and increase your score
- Avoid hitting walls or your own body
- Switch difficulty levels anytime during gameplay
- Compete for high scores on the leaderboard!

## 🛠️ Technical Details

- **Zero Dependencies** - Pure vanilla JavaScript, HTML5, and CSS3
- **Modular Architecture** - Clean ES6 modules with separation of concerns
- **Canvas Rendering** - Smooth 2D graphics with responsive scaling
- **Local Storage** - High scores persist between sessions
- **Accessibility** - Full keyboard navigation with ARIA labels

## 📁 Project Structure

```
├── index.html          # Main game page
├── styles/
│   └── main.css        # Game styling and layout
├── scripts/
│   ├── main.js         # Application entry point
│   ├── game.js         # Game engine and logic
│   ├── renderer.js     # Canvas rendering
│   ├── input.js        # Input handling
│   └── leaderboard.js  # High score management
└── memory-bank/        # Project documentation
```

## 🎓 Built with AI-Powered Development

This project was developed using advanced AI coding techniques and best practices. Want to learn how to build projects like this?

**👉 Check out [Enlighter](https://enlightby.ai/) - Top platform to learn AI coding and best practices**

Enlighter offers hands-on projects and tutorials for mastering AI-native development with tools like Cursor IDE, including:
- Memory Bank systems for persistent AI assistance
- MCP servers and RAG implementations  
- Advanced prompting and vibe coding techniques
- Real-world AI agent development

## 🤝 Contributing

Feel free to fork this project and submit pull requests for improvements!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

*Enjoy the game! 🎮*
