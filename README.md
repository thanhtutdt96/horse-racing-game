# Horse Racing Game

An interactive horse racing simulation game built with modern web technologies. Watch as 20 unique horses compete across 6 rounds with real-time animations and comprehensive race results.

## Game Overview

Experience the excitement of horse racing with:

- **20 Unique Horses** - Each with distinctive names, colors, and condition scores (1-100)
- **6 Racing Rounds** - Progressive distances from 1200m to 2200m
- **Real-time Racing** - Watch horses move visually across the track with smooth animations
- **Dynamic Selection** - 10 random horses compete in each round
- **Live Results** - Real-time rankings and detailed race statistics
- **Interactive Controls** - Generate horses, start/pause races, and reset tournaments
- **Responsive Design** - Beautiful UI that works on desktop and mobile

### Racing Rounds

1. **Round 1**: 1200 meters
2. **Round 2**: 1400 meters
3. **Round 3**: 1600 meters
4. **Round 4**: 1800 meters
5. **Round 5**: 2000 meters
6. **Round 6**: 2200 meters

## Technologies Used

### Frontend Framework

- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Static type checking for enhanced development experience
- **Vite** - Fast build tool and development server

### Styling

- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Beautiful component library for Tailwind CSS

### State Management

- **Vuex 4** - Centralized state management for Vue.js applications

### Testing

- **Vitest** - Fast unit testing framework
- **Vue Test Utils** - Official testing utilities for Vue components
- **jsdom** - DOM implementation for Node.js testing environment

### Development Tools

- **ESLint** - Code linting and formatting
- **Prettier** - Code formatting

## Setup Instructions

### Prerequisites

- **Node.js** (v20 or higher)
- **npm** package manager

### Installation

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Open in browser**
   Navigate to `http://localhost:5173`

## How to Play

1. **Generate Horses**: Click "Generate Horses & Schedule" to create 20 unique horses and set up the race schedule
2. **Start Racing**: Click "Start Racing" to begin the tournament
3. **Watch the Action**: Observe horses racing in real-time with position updates
4. **View Results**: Check the Results panel for race outcomes and statistics
5. **Control Racing**: Use pause/resume functionality to control race flow
6. **Reset**: Start fresh with the "Reset Game" button

## Running Tests

### Test Commands

```bash
# Run tests in watch mode (development)
npm test

# Run tests once and exit
npm run test:run

# Generate coverage report
npm run coverage

# Open interactive test UI in browser
npm run test:ui
```

## Build for Production

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```
