# Specification: Win Detection & Game Flow

## Goal
Implement complete win/draw detection and game state management to enable full gameplay lifecycle from start to finish, including win condition checking for all 8 possible patterns, visual feedback for game outcomes, and game reset functionality.

## User Stories
- As a player, I want the game to automatically detect when I've won by completing a row, column, or diagonal so that I know I've won immediately
- As a player, I want to see a clear message announcing the winner so that the game outcome is obvious
- As a player, I want the winning combination to be visually highlighted so that I can see which three cells won the game
- As a player, I want the game to detect when all cells are filled without a winner and announce a draw
- As a player, I want to start a new game at any time using a "New Game" button so that I can play multiple rounds
- As a player, I want cells to become unclickable after the game ends so that the final board state is preserved

## Core Requirements

### Functional Requirements
- Check for win conditions immediately after each move (before turn switching)
- Detect all 8 possible winning combinations: 3 rows, 3 columns, 2 diagonals
- Detect draw when all 9 cells are filled with no winner
- Display "Player 1 Wins!" or "Player 2 Wins!" message replacing turn indicator
- Display "It's a Draw!" message for draw conditions
- Visually highlight the three cells forming the winning combination
- Provide "New Game" button visible during gameplay and after game end
- Prevent cell clicks when game is in ended state (win or draw)
- Reset board, game state, and turn to initial values on new game
- Maintain generic player labels "Player 1" and "Player 2"

### Non-Functional Requirements
- Purely frontend implementation with no API integration
- Maintain accessibility standards with ARIA live regions for announcements
- Ensure keyboard navigation remains functional
- Maintain responsive design across all breakpoints
- Use existing component architecture (GameBoard.vue, GameCell.vue)
- Follow Vue 3 Composition API patterns already established

## Visual Design
No mockups provided. Design should maintain consistency with existing horse-themed aesthetic.

### UI Elements to Implement
- Turn indicator transforms to win/draw message in same location
- Winning cells receive distinct visual highlighting (background color change)
- "New Game" button positioned below game board, centered
- Button should follow existing style patterns (colors, sizing, accessibility)

### Responsive Considerations
- Win message should scale appropriately on mobile ($mobile-max: 768px)
- Winning cell highlighting must remain visible at all viewport sizes
- "New Game" button must meet 44px minimum touch target on mobile

## Reusable Components

### Existing Code to Leverage
- **GameBoard.vue**: Already manages board state array, current player, and turn display
  - Reuse: `board` ref, `currentPlayer` ref, computed properties pattern
  - Extend: Add game state tracking, win detection logic, reset functionality
- **GameCell.vue**: Already handles cell rendering, occupied state, click handling
  - Reuse: Props interface, event emission, accessibility attributes
  - Extend: Add winning cell highlighting via new prop
- **Existing Stylus variables**: Use $grass-green, $dirt-brown, $white, $black for highlighting
- **Accessibility patterns**: Maintain existing aria-live, role, aria-label patterns
- **Responsive breakpoints**: Use existing $mobile-max and $desktop-min variables

### New Components Required
None. All functionality can be added to existing GameBoard.vue and GameCell.vue components.

## Technical Approach

### Data Structures
**Winning Combinations Constant** (GameBoard.vue):
```javascript
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Center column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6]  // Diagonal top-right to bottom-left
]
```

**Game State** (GameBoard.vue):
```javascript
const gameState = ref('playing') // Values: 'playing', 'player1_wins', 'player2_wins', 'draw'
const winningCombination = ref(null) // Array of indices [0, 1, 2] or null
```

### Game Flow Logic

**Move Handler Enhancement**:
1. Validate cell is empty AND game state is 'playing'
2. Update board with current player
3. Check for win condition
4. If win detected: update gameState, store winningCombination
5. Else if board full: update gameState to 'draw'
6. Else: switch current player

**Win Detection Algorithm**:
```javascript
const checkWinner = () => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination
    if (board.value[a] &&
        board.value[a] === board.value[b] &&
        board.value[a] === board.value[c]) {
      return { winner: board.value[a], combination }
    }
  }
  return null
}
```

**Draw Detection**:
```javascript
const isBoardFull = () => {
  return board.value.every(cell => cell !== null)
}
```

**Reset Functionality**:
```javascript
const resetGame = () => {
  board.value = Array(9).fill(null)
  currentPlayer.value = 'player1'
  gameState.value = 'playing'
  winningCombination.value = null
}
```

### Component Updates

**GameBoard.vue Changes**:
- Add `gameState` and `winningCombination` refs
- Add `WINNING_COMBINATIONS` constant
- Add `checkWinner()`, `isBoardFull()`, `resetGame()` functions
- Update `handleCellClick()` to check game state and detect win/draw
- Update `currentPlayerDisplay` computed to show win/draw messages
- Add "New Game" button in template with click handler
- Pass `isWinningCell` prop to GameCell components

**GameCell.vue Changes**:
- Add `isWinningCell` prop (boolean)
- Add CSS class binding for winning cell highlight
- Add new Stylus style for `.winning-cell` class with distinct background

### State Transitions
- `playing` -> `player1_wins`: When Player 1 completes winning combination
- `playing` -> `player2_wins`: When Player 2 completes winning combination
- `playing` -> `draw`: When board full with no winner
- `player1_wins` | `player2_wins` | `draw` -> `playing`: On new game button click

### Testing Requirements
- Unit tests for `checkWinner()` with all 8 winning patterns
- Unit tests for `isBoardFull()`
- Unit tests for each state transition
- Unit tests for move prevention in ended states
- E2E tests for complete game flows (win, draw, reset)
- Accessibility testing for screen reader announcements

## Out of Scope
- Custom player names
- Game history or move tracking
- Undo/redo functionality
- AI opponent
- Multiplayer over network
- Custom board sizes
- API integration or statistics tracking
- Persistent state (localStorage/database)
- Win celebration animations
- Sound effects
- Score tracking across multiple games

## Success Criteria
- All 8 winning combinations correctly detected within 50ms of move
- Win/draw messages display immediately with proper ARIA announcements
- Winning cells visually highlighted with sufficient color contrast (4.5:1 minimum)
- Game state prevents moves after win/draw detected
- New Game button resets all state correctly within 100ms
- All existing accessibility features remain functional
- No regression in responsive behavior at any breakpoint
- 100% test coverage for win detection logic
