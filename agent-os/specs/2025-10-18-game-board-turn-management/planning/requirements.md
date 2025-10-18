# Spec Requirements: Game Board & Turn Management

## Initial Description
This is the foundational phase that implements the core game board and turn management system for the horse-themed tic-tac-toe game.

Key components from the roadmap:
- Create the 3x3 game board using Vue 3 components
- Implement turn switching logic between two players
- Set up state management for the game
- Build the basic interactive grid

**Context**:
- This is Phase 1 of an 8-phase roadmap
- Tech stack: Vue 3 with Composition API, Vite, Pug, Stylus
- Local two-player game (hot-seat style)
- Foundation for horse-themed tic-tac-toe game
- Timeline: 2-3 days of development

## Requirements Discussion

### First Round Questions

**Q1:** I'm assuming we'll structure this as a GameBoard.vue component containing 9 GameCell.vue child components, with reactive state managed directly in GameBoard using Vue 3's ref/reactive. Should we keep it simple like this, or do you want a separate composable or store?

**Answer:** Keep it simple with reactive state directly in GameBoard.

**Q2:** For the player markers in this horse-themed game, I'm thinking we start with simple text "H" characters (one white, one black) to represent horses. The horse SVG graphics can come later in Phase 3. Does that work, or do you want actual horse icons from the start?

**Answer:** Start with "H" markers - white "H" for Player 1, black "H" for Player 2.

**Q3:** For cell interaction, I assume: click empty cell → place current player's marker → switch turns. Clicking an occupied cell does nothing. Is that the behavior you want?

**Answer:** Yes, exactly that behavior.

**Q4:** Should cells have visual hover states to indicate they're clickable? Something like a subtle background color change or border highlight?

**Answer:** Yes, cells should have hover states. Cell background should be dirt brown by default, change to grass green on hover, and stay grass green when a marker is placed.

**Q5:** For the game board layout, I'm thinking: full-width on mobile, max-width of around 600px on desktop, centered on the page. The cells would be perfect squares with borders between them. Sound good?

**Answer:** Yes, that sounds perfect.

**Q6:** The turn indicator - should it be above the board, below it, or on the side? And should it just say "Player 1's Turn" / "Player 2's Turn"?

**Answer:** (Answered in follow-up: Above the board with "Player X's Turn" text)

**Q7:** Do you want a reset/new game button included in this phase, or should that wait until after win detection is implemented in Phase 2?

**Answer:** Wait until Phase 2 - defer reset functionality.

**Q8:** For styling preferences: do you want rounded corners on cells (softer look) or sharp corners (more grid-like)? Any specific color scheme in mind for the board and background?

**Answer:** Sharp corners. (Color details provided in follow-up)

**Q9:** Is there anything you specifically DON'T want in this phase? For example: animations, sound effects, player name customization, etc.?

**Answer:** No animations, keep it simple for Phase 1. Just core functionality.

### Existing Code to Reference

No similar existing features identified for reference. This is a new project.

### Follow-up Questions

**Follow-up 1:** For the color specifications you mentioned (dirt brown, grass green) - could you provide specific hex codes or color names you'd like? This will ensure consistency.

**Answer:** Use reasonable defaults - #8B4513 for saddle brown (dirt), #7CB342 for fresh grass green.

**Follow-up 2:** For the "H" markers - any preferences on font size, weight, or family? Should they scale responsively with the cell size?

**Answer:** Markers should be responsive and fill 60% of the cell. Font weight and family to be determined based on best practices.

**Follow-up 3:** You mentioned borders between cells - should these have a specific color to continue the dirt/grass theme? Maybe a darker brown to look like wood dividers?

**Answer:** Yes, cells should have dividers styled to look like wood. Dividers should be 5% the width of the game board.

**Follow-up 4:** The turn indicator placement - you mentioned it earlier. Should it be above the board, below it, or on the side?

**Answer:** Above the board.

**Follow-up 5:** For the game board max-width of 600px - should there be any padding/margin around the board itself, or should the cells go edge-to-edge within that container?

**Answer:** 5% padding on the left and right of the game board.

**Follow-up 6:** When you say cells should be perfect squares - should the cell width be based on a percentage of the board width, or a fixed pixel size?

**Answer:** Cells should be 30% the width of the game board. All cells should be the same size and maintain perfect square proportions.

## Visual Assets

### Files Provided:
No visual assets provided.

### Visual Insights:
No visual files were found in the planning folder.

## Requirements Summary

### Functional Requirements
- 3x3 game board grid with 9 interactive cells
- Two-player turn-based gameplay (hot-seat style)
- Click empty cell to place current player's marker
- Automatic turn switching after valid move
- Clicking occupied cells has no effect
- Turn indicator displays current player's turn
- No reset functionality in this phase (deferred to Phase 2)

### Component Structure
- **GameBoard.vue**: Parent component containing game logic and state
  - Manages reactive state using Vue 3's ref/reactive
  - No separate composable or store needed
  - Renders 9 GameCell.vue children
  - Displays turn indicator above the board
- **GameCell.vue**: Individual cell component
  - Receives state and click handler as props
  - Displays player marker ("H") when occupied
  - Handles visual states (default, hover, selected)

### Visual Design Specifications

**Player Markers:**
- Player 1: White "H" character
- Player 2: Black "H" character
- Marker size: Fill 60% of cell dimensions
- Responsive scaling with cell size
- Font weight and family: Best practices (to be determined during implementation)

**Cell Styling:**
- Background color (default): Dirt brown (#8B4513)
- Background color (hover): Grass green (#7CB342)
- Background color (occupied): Grass green (#7CB342)
- Shape: Perfect squares with sharp corners
- Size: 30% of game board width (all cells identical)
- Dividers: Wood-styled borders at 5% of game board width

**Board Layout:**
- Mobile: Full width
- Desktop: Max-width 600px, centered
- Padding: 5% on left and right sides
- Cell arrangement: 3x3 grid

**Turn Indicator:**
- Position: Above the game board
- Text format: "Player X's Turn" (where X is 1 or 2)

### Reusability Opportunities
No existing code patterns identified. This is the foundational implementation for a new project.

### Scope Boundaries

**In Scope:**
- 3x3 interactive game board grid
- Turn management and switching
- Basic "H" text markers for players
- Hover and selection visual states
- Turn indicator display
- Responsive layout (mobile and desktop)
- Cell interaction (place marker on click)
- Wood-styled cell dividers
- Dirt brown and grass green color theme

**Out of Scope:**
- Win/draw detection (Phase 2)
- Reset/new game functionality (Phase 2)
- Player name customization
- Animations or transitions
- Sound effects
- Score tracking
- Horse SVG graphics (Phase 3)
- Timer functionality
- Online multiplayer
- AI opponent
- Game history or replay

### Technical Considerations
- Vue 3 with Composition API
- Vite build tool
- Pug templating
- Stylus for styling
- Local state management (no external store)
- Responsive design required
- Sharp corners (no border-radius)
- Perfect square cells with percentage-based sizing
- Color accessibility between white/black "H" markers and backgrounds

### Color Palette Reference
- Dirt Brown (default cell): #8B4513 (saddle brown)
- Grass Green (hover/selected): #7CB342 (fresh grass green)
- Player 1 Marker: White
- Player 2 Marker: Black
- Cell Dividers: Wood-styled (brown tone to be determined)

### Sizing & Spacing Specifications
- Game Board Max Width: 600px (desktop)
- Game Board Width: 100% (mobile)
- Board Padding: 5% left and right
- Cell Size: 30% of game board width (perfect squares)
- Cell Divider Width: 5% of game board width
- Marker Fill: 60% of cell dimensions
