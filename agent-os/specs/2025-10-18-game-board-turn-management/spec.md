# Specification: Game Board & Turn Management

## Goal
Implement the foundational 3x3 game board and turn management system for a horse-themed tic-tac-toe game, enabling two players to take turns placing markers in a responsive, interactive grid with visual feedback.

## User Stories
- As a player, I want to see a 3x3 game board so that I can play tic-tac-toe
- As a player, I want to click on an empty cell to place my marker so that I can make my move
- As a player, I want the turn to automatically switch after I make a move so that the other player can go
- As a player, I want to see whose turn it is so that I know when to make my move
- As a player, I want visual feedback when hovering over cells so that I know which cells are clickable
- As a player, I want the game to work on my phone and desktop so that I can play anywhere

## Core Requirements

### Functional Requirements
- Display a 3x3 interactive game board grid with 9 cells
- Allow players to click empty cells to place their marker (white "H" or black "H")
- Prevent players from clicking occupied cells
- Automatically switch turns after each valid move
- Display current player's turn above the board
- Maintain game state (board state, current player) reactively

### Non-Functional Requirements
- Responsive design that works on mobile (full-width) and desktop (max 600px centered)
- Accessible keyboard navigation for all interactive elements
- Clear visual distinction between clickable and non-clickable cells
- Sufficient color contrast for markers on backgrounds (WCAG AA minimum)
- Performance: Instant response to user clicks with no perceptible lag

## Visual Design

### Player Markers
- **Player 1 Marker**: White "H" character (#FFFFFF)
- **Player 2 Marker**: Black "H" character (#000000)
- **Marker Size**: Fill 60% of cell dimensions (width and height)
- **Font**: System font, bold weight, centered horizontally and vertically
- **Responsive**: Scale proportionally with cell size

### Cell Design
- **Shape**: Perfect squares with sharp corners (no border-radius)
- **Size**: 30% of game board width per cell
- **Default Background**: Dirt brown (#8B4513)
- **Hover Background**: Grass green (#7CB342) - only on empty cells
- **Occupied Background**: Grass green (#7CB342) - persists after marker placed
- **Cursor**: Pointer on hover for empty cells, default for occupied cells

### Cell Dividers
- **Style**: Wood-styled borders between cells
- **Width**: 5% of game board width
- **Color**: Dark brown (#654321 or similar) to simulate wood
- **Placement**: Between all cells creating the 3x3 grid

### Board Layout
- **Desktop**: Max-width 600px, horizontally centered on page
- **Mobile**: Full width (100vw or 100% of container)
- **Padding**: 5% on left and right sides of the board
- **Aspect Ratio**: Board maintains square proportions
- **Grid Structure**: CSS Grid with 3 columns and 3 rows

### Turn Indicator
- **Position**: Above the game board, centered
- **Text Format**: "Player 1's Turn" or "Player 2's Turn"
- **Font Size**: Responsive, legible on all screen sizes (minimum 18px on mobile)
- **Spacing**: Adequate margin below indicator and above board (e.g., 20-30px)

### Responsive Breakpoints
- **Mobile**: 0-768px (full-width board with 5% side padding)
- **Desktop**: 769px+ (max 600px board, centered with auto margins)

## Reusable Components

### Existing Code to Leverage
None - this is a new project with no existing codebase.

### New Components Required

**GameBoard.vue** - Parent component managing game state
- Reason: No existing game logic or board components
- Purpose: Centralize game state and orchestrate child components

**GameCell.vue** - Individual cell component
- Reason: No existing cell or grid cell components
- Purpose: Encapsulate cell rendering and interaction logic for reusability

## Technical Approach

### Database
Not applicable for Phase 1 - all state managed client-side in memory.

### API
Not applicable for Phase 1 - no backend integration required.

### Frontend

#### Component Structure

**GameBoard.vue**
- Template (Pug): Root container, turn indicator, 3x3 grid of GameCell components
- Script (Vue 3 Composition API):
  - Reactive state: `board` (array of 9 elements, null or 'player1'/'player2')
  - Reactive state: `currentPlayer` (ref: 'player1' or 'player2')
  - Method: `handleCellClick(index)` - validate move, update board, switch player
  - Method: `getCellValue(index)` - return marker type for cell
  - Method: `isCellOccupied(index)` - check if cell has marker
- Styling (Stylus):
  - Board container with max-width, centering, padding
  - CSS Grid layout for 3x3 cells
  - Turn indicator styling
  - Responsive breakpoints

**GameCell.vue**
- Props:
  - `value` (String|null): 'player1', 'player2', or null
  - `index` (Number): Cell position (0-8)
  - `onClick` (Function): Click handler from parent
- Template (Pug): Cell container with conditional marker display
- Script (Vue 3 Composition API):
  - Computed: `isOccupied` - derived from value prop
  - Computed: `markerChar` - 'H' if occupied, empty otherwise
  - Computed: `markerColor` - white for player1, black for player2
- Styling (Stylus):
  - Cell dimensions (30% width, aspect-ratio 1/1)
  - Background colors (default, hover, occupied states)
  - Marker styling (60% font size, centered)
  - Cursor states

#### State Management
- Local state using Vue 3's `ref()` and `reactive()` directly in GameBoard.vue
- No external store (Vuex/Pinia) needed for Phase 1
- Props/emits for parent-child communication

#### Styling Approach
- Use Stylus preprocessor
- Mobile-first responsive design
- CSS Grid for board layout
- CSS custom properties for theme colors (optional but recommended)
- No animations or transitions in Phase 1

#### Accessibility Considerations
- Semantic HTML: Use `<button>` elements for cells
- ARIA labels: `aria-label` on cells (e.g., "Cell 1", "Cell 1, Player 1")
- Keyboard navigation: Tab through cells, Enter/Space to activate
- Focus indicators: Visible outline on focused cells
- Color contrast: Ensure white/black markers meet WCAG AA on both backgrounds
- Screen reader announcements: Turn indicator readable by screen readers

### Testing
- Unit tests for GameBoard component:
  - Initial state renders correctly
  - Cell click updates board state
  - Turn switches after valid move
  - Occupied cells cannot be clicked
- Unit tests for GameCell component:
  - Renders marker when occupied
  - Hover state only on empty cells
  - Emits click event correctly
- E2E tests:
  - Complete game flow (9 moves)
  - Responsive layout at mobile and desktop sizes
  - Keyboard navigation works

## Out of Scope
- Win/draw detection logic (Phase 2)
- Reset/new game button (Phase 2)
- Player name customization
- Animations or transitions on cell clicks
- Sound effects
- Score tracking or statistics
- Horse SVG graphics (Phase 3 - using "H" text for now)
- Timer or move countdown
- Undo/redo functionality
- Online multiplayer (Phase 7)
- AI opponent (Phase 8)
- Game history or replay
- Persistent data storage

## Success Criteria
- Players can complete a full 9-move game by alternating turns
- Board is responsive and usable on mobile devices (375px width) and desktop (1920px width)
- All cells are keyboard accessible and can be activated with Enter/Space
- Color contrast meets WCAG AA standards (4.5:1 minimum for text)
- Zero console errors or warnings
- Turn indicator correctly displays current player throughout the game
- Hover states provide clear visual feedback on empty cells
- Occupied cells cannot be clicked and show appropriate cursor
