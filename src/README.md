# 🎮 Tic Tac Toe | React

A modern, interactive, and responsive Tic Tac Toe game built with **React 19** and **JavaScript**.

This project features a clean user interface, customizable player names, real-time turn management, winner detection, and game history tracking. It is designed to provide a smooth two-player gaming experience across desktop and mobile devices.

## ✨ Features

- 🎯 Interactive two-player gameplay
- 👥 Play with X and O symbols
- ✏️ Customize player names
- 🔄 Restart the game at any time
- 🏆 Automatic winner detection
- 🤝 Draw detection
- 📜 Track and display game history
- 🎨 Clean and responsive user interface
- 📱 Compatible with desktop, tablet, and mobile screens

## 🛠️ Built With

| Technology        | Purpose                           |
| ----------------- | --------------------------------- |
| React 19          | Building reusable UI components   |
| JavaScript (ES6+) | Game logic and functionality      |
| CSS3              | Styling and responsive design     |
| HTML5             | Application structure             |
| Vite              | Development server and build tool |

## 📂 Project Structure

```text
react-tic-tac-toe/
├── public/
│   └── game-logo.png
├── src/
│   ├── components/
│   │   ├── Player.jsx
│   │   ├── GameBoard.jsx
│   │   ├── GameOver.jsx
│   │   └── Log.jsx
│   ├── utils/
│   │   └── gameLogic.js
│   ├── App.jsx
│   ├── index.css
│   └── index.jsx
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/negar-younesi/react-tic-tac-toe.git
```

**2. Navigate to the project directory**

```bash
cd react-tic-tac-toe
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📜 Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Starts the development server     |
| `npm run build`   | Creates a production build        |
| `npm run preview` | Previews the production build     |
| `npm run lint`    | Runs ESLint to check code quality |

## 🧠 Key Concepts & Learning Outcomes

Through this project, I practiced and strengthened my understanding of:

- Building reusable and maintainable React components.
- Managing application state using the `useState` Hook.
- Using `useMemo` for memoizing derived values.
- Passing data and event handlers through props.
- Implementing game logic with JavaScript.
- Managing conditional rendering and user interactions.
- Working with array methods such as `map()`.
- Organizing application logic into separate utility functions.
- Creating responsive layouts using CSS.

## 🔮 Future Improvements

- [ ] Add a single-player mode with an AI opponent.
- [ ] Implement an AI opponent using the Minimax algorithm.
- [ ] Add score tracking for both players.
- [ ] Save game statistics using Local Storage.
- [ ] Add sound effects and enhanced animations.
- [ ] Introduce light and dark themes.
- [ ] Add online multiplayer support.

## 👩‍💻 Author

**Negar Younesi**

Frontend Developer | React Developer

- GitHub: [@negar-younesi](https://github.com/negar-younesi)

---

⭐ If you find this project interesting, feel free to give it a star!
