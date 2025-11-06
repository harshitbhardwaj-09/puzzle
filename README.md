# Pattern Puzzle Game

A challenging pattern recognition game built with React and TypeScript. Test your ability to decode visual patterns from flashing squares on a 5x5 grid.

## 🎮 Game Overview

The game presents a 5x5 grid where certain squares flash following a hidden pattern. Your goal is to observe the flashing sequence and identify the underlying rule by selecting the squares you believe were flashing.

### Levels

1. **Level 1 - Even Indices**: Squares where index % 2 === 0
2. **Level 2 - Diagonals**: Squares where (row === col) or (row + col === 4)
3. **Level 3 - Prime Numbers**: Squares whose index is a prime number
4. **Level 4 - Center Cluster**: Center square (12) and its 4 direct neighbors
5. **Level 5 - Modulo Pattern**: Squares where (row + col) % 3 === 0

## 🚀 How to Run Locally

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**:
   ```bash
   cd puzzle
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   - The app will be running at `http://localhost:5173` (or the port shown in terminal)
   - Open the URL in your browser

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## 📦 Project Structure

```
puzzle/
├── src/
│   ├── components/
│   │   ├── Cell.tsx          # Individual grid cell component
│   │   ├── Cell.css
│   │   ├── Grid.tsx          # 5x5 grid component
│   │   ├── Grid.css
│   │   ├── Game.tsx          # Main game logic component
│   │   └── Game.css
│   ├── utils/
│   │   └── gameRules.ts      # Level rules and game logic utilities
│   ├── types/
│   │   └── game.ts           # TypeScript type definitions
│   ├── App.tsx               # Root app component
│   ├── App.css
│   ├── main.tsx              # Application entry point
│   └── index.css             # Global styles and theme variables
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## ✨ Features

- **5 Progressive Levels**: Each level introduces a new pattern rule
- **Visual Feedback**: Color-coded feedback for correct, incorrect, and missed squares
- **Score System**: Earn points based on accuracy and time remaining
- **Timer**: 10-second observation period for each level
- **Hints**: Helpful hints provided after incorrect answers
- **Theme Toggle**: Switch between light and dark themes
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Smooth Animations**: CSS-based animations for flashing and feedback

## 🎯 How to Play

1. **Watch**: Observe the grid as squares flash for 10 seconds
2. **Select**: After the flashing stops, click on the squares you believe were flashing
3. **Submit**: Click "Submit Answer" to check your selection
4. **Learn**: Review feedback and hints if needed
5. **Progress**: Complete all 5 levels to win!

## 🛠️ Technologies Used

- **React 18**: UI library with functional components and hooks
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool and dev server
- **CSS3**: Custom styling with CSS variables for theming
- **No External UI Libraries**: Pure CSS for styling

## 📝 Code Quality

- **Modular Architecture**: Reusable components with clear separation of concerns
- **TypeScript**: Full type safety throughout the codebase
- **DRY Principles**: Shared utilities and reusable logic
- **Clean Code**: Well-commented important logic
- **Responsive Design**: Mobile-first approach with media queries

## 🎨 Customization

You can easily customize the game by:

- **Adding More Levels**: Edit `src/utils/gameRules.ts` to add new pattern rules
- **Changing Timing**: Adjust `FLASHING_DURATION` in `Game.tsx`
- **Modifying Colors**: Update CSS variables in `index.css`
- **Adjusting Grid Size**: Change `GRID_SIZE` in `gameRules.ts` (requires additional CSS updates)

## 📄 License

This project is created for educational and assessment purposes.

---

**Enjoy the game and good luck finding the patterns!** 🎮


