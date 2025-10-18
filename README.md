# Horse Tic-Tac-Toe

A horse-themed tic-tac-toe game built with Vue 3, Vite, Pug, and Stylus.

## Tech Stack

- **Framework:** Vue 3 with Composition API
- **Build Tool:** Vite
- **Template Engine:** Pug
- **CSS Preprocessor:** Stylus
- **Package Manager:** npm

## Project Structure

```
src/
├── assets/
│   └── styles/
│       ├── variables.styl    # Global color and breakpoint variables
│       ├── reset.styl        # CSS reset styles
│       └── global.styl       # Global application styles
├── components/               # Vue components will be added here
├── App.vue                   # Main application component
└── main.js                   # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server (runs on http://localhost:3000)
npm run dev
```

The development server includes:
- Hot Module Replacement (HMR)
- Automatic browser refresh on file changes
- Pug template compilation
- Stylus preprocessing

### Build for Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Design System

### Colors

- **Dirt Brown:** `#8B4513` - Default cell background
- **Grass Green:** `#7CB342` - Hover and occupied cell background
- **White:** `#FFFFFF` - Player 1 marker
- **Black:** `#000000` - Player 2 marker
- **Wood Brown:** `#654321` - Cell dividers

### Responsive Breakpoints

- **Mobile:** 0-768px
- **Desktop:** 769px+

## Development Standards

This project follows specific coding standards:

- Mobile-first responsive design
- Accessible keyboard navigation
- WCAG AA color contrast compliance
- Semantic HTML
- Vue 3 Composition API patterns
- Minimal, focused components
