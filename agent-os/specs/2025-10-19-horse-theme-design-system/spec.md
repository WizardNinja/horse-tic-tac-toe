# Specification: Horse Theme Design System

## Goal
Transform the tic-tac-toe game with a cohesive horse/equestrian theme that replaces text markers with SVG horse icons, implements rustic wood fence grid styling, adds a pastoral background, and establishes a comprehensive design system with western-style typography while maintaining all existing functionality and responsive behavior.

## User Stories
- As a player, I want to see charming horse icons instead of X and O markers so that the game feels more thematic and visually engaging
- As a player, I want the game board to have a rustic, western aesthetic with wood fence styling so that the equestrian theme is cohesive throughout
- As a player, I want clear visual distinction between the two players through different horse icons and colors so that I can easily track moves
- As a player, I want the game to maintain its responsive design across all devices so that I can play comfortably on mobile, tablet, or desktop
- As a player, I want all existing game functionality (win detection, turn management) to work identically so that the theme enhances rather than disrupts gameplay

## Core Requirements

### Functional Requirements
- Replace text-based "H" markers with SVG horse icons (head profile for Player 1, full horse silhouette for Player 2)
- Apply chestnut (reddish-brown) color to Player 1's horse head icon
- Apply palomino (golden) color to Player 2's full horse icon
- Transform grid lines between cells to look like rustic wood fence boards
- Add illustrated/painted pastoral background scene that doesn't distract from gameplay
- Apply western-style typography to all text elements (headings, turn indicator, button)
- Update player labels from "Player 1" and "Player 2" to "Rider 1" and "Rider 2"
- Maintain all existing game functionality including turn management, win detection, and draw detection
- Preserve existing win detection visual effects (gold highlight with pulse animation)
- Ensure responsive design works across mobile, tablet, and desktop viewports

### Non-Functional Requirements
- SVG icons must scale properly within game cells at all viewport sizes
- Maintain minimum 44x44px touch target sizes for mobile accessibility
- Ensure color contrast meets WCAG 4.5:1 standards for accessibility
- Keep interactions immediate with no new animations (except existing win pulse)
- Maintain existing keyboard navigation and ARIA labels
- Optimize SVG and background assets for web performance
- Ensure cross-browser compatibility for SVG rendering and web fonts

## Visual Design

### Mockups Reference
- `planning/visuals/player-1-horse.svg` - Horse head profile silhouette for Player 1/Rider 1
- `planning/visuals/player-2-horse.svg` - Full horse silhouette for Player 2/Rider 2

### Color Palette
Define comprehensive Stylus color variables in `variables.styl`:

**Primary Player Colors:**
- `$chestnut` - #A0522D (reddish-brown for Rider 1 horse icon)
- `$palomino` - #DAA520 (golden color for Rider 2 horse icon)

**Wood/Fence Colors:**
- `$fence-wood-light` - #8B7355 (lighter wood tone for fence texture)
- `$fence-wood-dark` - #5D4E37 (darker wood tone for fence depth)
- Keep existing `$wood-brown` (#654321) for board container background

**Background Colors:**
- `$pasture-green` - #7CB342 (existing grass-green, primary pasture color)
- `$pasture-green-dark` - #689F38 (darker grass for depth)
- `$sky-blue` - #87CEEB (soft sky blue for background)
- `$sky-blue-light` - #B0E0E6 (lighter sky tone)

**Supporting Colors:**
- `$stable-grey` - #8B8B83 (neutral accent color for text/borders)
- `$barn-red` - #8B0000 (potential accent color for future use)
- Keep existing `$dirt-brown`, `$white`, `$black` variables
- Keep gold (#FFD700) for winning cell highlight

### Typography
- **Font Family:** Western-style web font (recommend "Rye" from Google Fonts as primary choice)
- **Fallback Stack:** 'Rye', 'Georgia', 'Times New Roman', serif
- **Application:** All text elements including h1 title, turn indicator, button, and ARIA labels
- **Loading:** Import via Google Fonts CDN in App.vue
- **Sizes:** Maintain existing responsive font size patterns

### Grid Styling
- Transform grid gap/borders to look like rustic wood fence boards
- Use texture or gradient to simulate wood grain appearance
- Apply `$fence-wood-light` and `$fence-wood-dark` for dimensional effect
- Maintain clear cell boundaries for usability (5% gap on desktop, 4% on mobile)
- Consider using box-shadow or border styling to create fence board depth

### Background Design
- Style: Illustrated or painted (not photographic) pastoral scene
- Elements: Rolling pasture fields with `$pasture-green` tones, distant sky with `$sky-blue` gradient
- Integration: Apply to `.app` container or `body` via background-image
- Responsiveness: Use background-size: cover and background-position: center
- Subtlety: Ensure background doesn't compete with foreground game elements
- Consider using CSS gradient for simple painted sky-to-grass effect, or source/create illustrated background image

### Component Visual Specifications

**GameCell Modifications:**
- Replace text marker span with SVG icon
- SVG sizing: 60-70% of cell size to match existing marker proportions
- Apply fill color via CSS using computed color property
- Ensure SVG maintains aspect ratio with proper viewBox settings
- Keep existing cell background colors and hover states
- Maintain winning cell gold highlight and pulse animation

**GameBoard Modifications:**
- Update grid gap styling to create wood fence appearance
- Consider adding pseudo-elements or border styling for fence texture
- Apply background styling to container for pastoral scene
- Update text content: "Player 1's Turn" → "Rider 1's Turn", "Player 1 Wins!" → "Rider 1 Wins!"
- Apply western typography to turn indicator
- Style New Game button with western aesthetic (consider wood-style button or rope border)

**App.vue Modifications:**
- Update h1 text: "Horse Tic-Tac-Toe" (already matches requirements)
- Apply western typography to h1
- Import and apply web font
- Add pastoral background to `.app` container or body
- Ensure background doesn't interfere with component layout

## Reusable Components

### Existing Code to Leverage

**Component Structure:**
- `GameBoard.vue` - Reuse existing component structure, props, state management, and game logic
- `GameCell.vue` - Reuse existing component structure, click handlers, accessibility features, and conditional styling
- Win detection logic in GameBoard (WINNING_COMBINATIONS array and checkWinner function) - Keep unchanged
- Turn management and game state handling - Keep unchanged

**Styling Patterns:**
- Responsive breakpoint system in `variables.styl` ($mobile-max, $desktop-min) - Maintain existing patterns
- CSS Grid layout for game board - Keep existing grid-template-columns and aspect-ratio patterns
- Accessibility patterns: ARIA labels, focus-visible states, minimum touch targets - Preserve all existing patterns
- Existing color variable system in `variables.styl` - Extend with new horse theme colors
- Component-scoped Stylus styling pattern - Continue using for all modifications

**Accessibility Features:**
- Keyboard navigation (tabindex, keydown handlers) - Maintain unchanged
- ARIA roles and labels (role="grid", role="gridcell", aria-label) - Update text only, keep structure
- Focus indicators (outline styling with #FFD700 gold) - Keep unchanged
- Screen reader announcements (aria-live, aria-atomic on turn indicator) - Keep unchanged

### New Components Required

**None Required** - All functionality can be achieved by modifying existing components and adding new assets.

**New Assets Needed:**
- player-1-horse.svg (provided in planning/visuals) - Import into GameCell.vue
- player-2-horse.svg (provided in planning/visuals) - Import into GameCell.vue
- Western web font (Rye or similar) - Import via Google Fonts CDN
- Optional: Pastoral background illustration/image if not using pure CSS gradient approach

**Why New Code/Assets Are Needed:**
- SVG horse icons don't exist in current codebase and are provided as new assets specific to theme
- Western typography requires new font import to achieve aesthetic
- Pastoral background is new visual requirement for theme
- All modifications are additive/replacement rather than structural changes

## Technical Approach

### Database
Not applicable - This is a frontend-only feature with no backend or data persistence requirements.

### API
Not applicable - This is a frontend-only feature with no API integration requirements.

### Frontend

**Component Modifications:**

1. **GameCell.vue Changes:**
   - Import SVG files at top of script: `import Player1HorseIcon from '../path/to/player-1-horse.svg'` and `import Player2HorseIcon from '../path/to/player-2-horse.svg'`
   - Replace marker span template logic to conditionally render SVG component instead of text character
   - Update markerColor computed property to return `$chestnut` for player1 and `$palomino` for player2
   - Add SVG styling to scale properly within cell (width/height 60%, maintain aspect ratio)
   - Update aria-label to say "Rider 1" or "Rider 2" instead of "Player 1" or "Player 2"
   - Ensure SVG fill color is applied via CSS using computed color property
   - Keep all existing click handlers, hover states, winning cell logic unchanged

2. **GameBoard.vue Changes:**
   - Update currentPlayerDisplay computed property string literals: "Player 1" → "Rider 1", "Player 2" → "Rider 2"
   - Modify grid styling: Add border or pseudo-element styling to create wood fence appearance on grid gaps
   - Consider adding ::before/::after pseudo-elements on .game-board for fence texture
   - Apply western typography to .turn-indicator class
   - Style .new-game-button with western aesthetic
   - Add background styling to container if applying pastoral background here
   - Keep all game logic (checkWinner, resetGame, handleCellClick) completely unchanged

3. **App.vue Changes:**
   - Import western web font in style section: `@import url('https://fonts.googleapis.com/css2?family=Rye&display=swap')`
   - Apply font-family: 'Rye', serif to body and h1
   - Add pastoral background to .app container or body element
   - Use CSS gradient for painted sky-to-grass effect: `background: linear-gradient(to bottom, $sky-blue-light 0%, $sky-blue 30%, $pasture-green-dark 70%, $pasture-green 100%)`
   - Alternatively, apply background-image if using illustrated asset
   - Ensure background doesn't affect layout (use background-attachment: fixed if needed)

4. **variables.styl Additions:**
   - Add all new color variables defined in Visual Design section
   - Document each variable with inline comment explaining usage
   - Organize new variables in logical groups (player colors, fence colors, background colors)
   - Keep all existing variables unchanged

**Asset Integration Strategy:**

1. **SVG Files:**
   - Place player-1-horse.svg and player-2-horse.svg in `src/assets/icons/` directory
   - Ensure SVGs have proper viewBox attribute for aspect ratio preservation
   - Import as Vue components or use inline SVG in template
   - Apply fill color via CSS using style binding: `:style="{ fill: markerColor }"`
   - Test rendering across browsers (Chrome, Firefox, Safari, Edge)

2. **Web Font:**
   - Import "Rye" font from Google Fonts CDN in App.vue global styles
   - Add preconnect link for performance: `<link rel="preconnect" href="https://fonts.googleapis.com">`
   - Apply font-family to body for cascade to all text
   - Test font rendering across platforms (Windows, Mac, iOS, Android)
   - Verify fallback fonts work if web font fails to load

3. **Background Asset (if using image):**
   - Create or source illustrated pastoral background (not photographic)
   - Optimize image size (recommend SVG or optimized PNG/JPG under 200KB)
   - Place in `src/assets/images/` directory
   - Apply via CSS: `background-image: url('@/assets/images/pastoral-background.svg')`
   - Use background-size: cover and background-position: center for responsive behavior

**Responsive Considerations:**

- Maintain existing breakpoint values: $mobile-max (768px), $desktop-min (769px)
- Test SVG scaling at all viewport sizes from 320px to 1920px width
- Verify fence styling renders clearly on mobile screens
- Ensure background image/gradient looks good at all aspect ratios
- Test touch targets remain 44x44px minimum on mobile
- Verify western font remains readable at mobile font sizes
- Test on physical devices: iPhone, iPad, Android phone/tablet

### Testing

**Test Coverage Requirements:**

1. **Visual Regression Tests:**
   - Verify SVG horse icons render correctly in all cells
   - Confirm chestnut and palomino colors are applied correctly
   - Validate wood fence grid styling appears as intended
   - Check pastoral background displays without layout issues
   - Verify western typography loads and displays correctly

2. **Functional Tests:**
   - Confirm all existing game logic tests pass unchanged
   - Verify win detection still highlights correct cells with gold
   - Validate pulse animation still triggers on win
   - Test turn switching works correctly with new "Rider" labels
   - Confirm New Game button resets board properly

3. **Accessibility Tests:**
   - Verify ARIA labels updated to "Rider 1" and "Rider 2"
   - Test keyboard navigation still works with Tab and Enter/Space
   - Validate focus indicators remain visible on all interactive elements
   - Confirm screen reader announces "Rider 1's Turn" correctly
   - Test color contrast ratios meet WCAG standards (chestnut/palomino on cell backgrounds)

4. **Responsive Tests:**
   - Test layout on mobile viewport (320px - 768px)
   - Test layout on tablet viewport (769px - 1024px)
   - Test layout on desktop viewport (1025px+)
   - Verify SVG icons scale proportionally at all sizes
   - Confirm touch targets meet 44x44px minimum on mobile
   - Test on actual devices: iPhone, iPad, Android phone

5. **Cross-Browser Tests:**
   - Test in Chrome (latest)
   - Test in Firefox (latest)
   - Test in Safari (latest)
   - Test in Edge (latest)
   - Verify SVG rendering consistency
   - Confirm web font loads properly

## Out of Scope

### Features Not Being Built
- Animations beyond existing win detection pulse effect
- Sound effects or audio feedback
- New gameplay features or game modes
- Multiplayer or network functionality
- Score tracking or game history
- Additional theme options or theme switcher
- Photographic backgrounds (only illustrated/painted style in scope)
- Additional game piece options beyond provided horse SVGs

### Future Enhancements (Not in Current Spec)
- Multiple theme options (could add barn theme, stable theme, etc.)
- Sound effects for moves and wins (horse neighs, hoofbeats)
- Animated horse galloping on win
- Leaderboard or score persistence
- Different difficulty levels or AI opponent
- Custom player names instead of Rider 1/Rider 2
- Social sharing of game results

### Items Explicitly Excluded
- Changes to game logic or rules
- Backend or database integration
- User authentication or profiles
- Progressive Web App (PWA) features
- Internationalization (i18n) for multiple languages
- Dark mode or alternate color schemes

## Success Criteria

### Visual Cohesion
- All UI elements work together as a unified horse/equestrian theme
- Color palette feels authentic with chestnut and palomino horse colors clearly distinguishable
- Wood fence grid styling creates rustic aesthetic without reducing clarity
- Pastoral background enhances theme without distracting from gameplay
- Western typography reinforces theme throughout all text elements

### Functional Preservation
- All existing game functionality works identically to current implementation
- Win detection logic operates unchanged and highlights winning cells with gold pulse
- Turn management switches correctly between Rider 1 and Rider 2
- New Game button resets board to initial state
- Responsive design maintains existing behavior across mobile, tablet, and desktop
- Performance not negatively impacted by new assets or styling

### User Experience
- Horse theme is immediately recognizable and charming
- Game remains easy to understand and play for new users
- Visual distinction between Rider 1 (chestnut head) and Rider 2 (palomino full horse) is clear
- Visual feedback for moves and wins remains immediate and clear
- Touch targets work reliably on mobile devices (minimum 44x44px)
- Typography remains readable at all screen sizes

### Code Quality
- Design system well-documented in variables.styl with clear color naming and comments
- Components maintain clean, readable Vue.js structure
- Styles organized logically using existing Stylus patterns
- No duplication of existing code or styles
- SVG assets optimized for web delivery (clean markup, proper viewBox)
- Web font loaded efficiently via CDN with proper fallbacks
- All existing accessibility features preserved (ARIA, keyboard nav, focus indicators)

### Accessibility Maintained
- WCAG 2.1 Level AA color contrast standards met for all text and interactive elements
- Keyboard navigation continues to work for all game interactions
- Screen readers announce "Rider 1" and "Rider 2" correctly
- Focus indicators remain visible and clear on all interactive elements
- Touch targets meet minimum 44x44px size on mobile for accessibility
- Semantic HTML and ARIA roles preserved unchanged
