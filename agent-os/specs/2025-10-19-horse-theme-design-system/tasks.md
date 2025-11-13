# Task Breakdown: Horse Theme Design System

## Overview
Total Task Groups: 4
Assigned Implementers: ui-designer, testing-engineer
Estimated Timeline: 3-5 implementation cycles

This feature transforms the tic-tac-toe game with a comprehensive horse/equestrian theme while preserving all existing functionality. The implementation follows a layered approach: design system foundation, asset integration, component styling, and strategic testing.

## Task List

### Design System Foundation

#### Task Group 1: Design System Variables and Color Palette
**Assigned implementer:** ui-designer
**Dependencies:** None
**Complexity:** Low
**Estimated effort:** 1 cycle

- [x] 1.0 Complete design system foundation
  - [x] 1.1 Write 2-8 focused tests for design system variables
    - Limit to 2-8 highly focused tests maximum
    - Test only critical color variable usage (e.g., chestnut and palomino applied correctly)
    - Verify variables are accessible from components
    - Skip exhaustive testing of all color combinations
  - [x] 1.2 Extend variables.styl with comprehensive horse theme colors
    - Add Player Colors:
      - `$chestnut = #A0522D` (reddish-brown for Rider 1 horse icon)
      - `$palomino = #DAA520` (golden color for Rider 2 horse icon)
    - Add Wood/Fence Colors:
      - `$fence-wood-light = #8B7355` (lighter wood tone for fence texture)
      - `$fence-wood-dark = #5D4E37` (darker wood tone for fence depth)
      - Keep existing `$wood-brown = #654321` for board container background
    - Add Background Colors:
      - `$pasture-green = #7CB342` (existing grass-green, use for pasture)
      - `$pasture-green-dark = #689F38` (darker grass for depth)
      - `$sky-blue = #87CEEB` (soft sky blue for background)
      - `$sky-blue-light = #B0E0E6` (lighter sky tone)
    - Add Supporting Colors:
      - `$stable-grey = #8B8B83` (neutral accent color for future use)
      - `$barn-red = #8B0000` (potential accent color for future use)
    - Keep all existing variables: `$dirt-brown`, `$white`, `$black`, `$grass-green`, gold (#FFD700) for win highlight
    - Document each variable with inline comment explaining usage context
    - Organize variables logically: player colors, fence colors, background colors, supporting colors
  - [x] 1.3 Import western-style web font
    - Add Google Fonts preconnect for performance: `<link rel="preconnect" href="https://fonts.googleapis.com">`
    - Import "Rye" font from Google Fonts CDN in App.vue style section
    - Add font import: `@import url('https://fonts.googleapis.com/css2?family=Rye&display=swap')`
    - Apply font-family to body and h1: `font-family: 'Rye', Georgia, 'Times New Roman', serif`
    - Define fallback font stack for compatibility
    - Test font rendering across different browsers
  - [x] 1.4 Ensure design system tests pass
    - Run ONLY the 2-8 tests written in 1.1
    - Verify color variables are correctly defined and accessible
    - Verify web font loads and applies correctly
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 1.1 pass
- All horse theme color variables defined in variables.styl
- Color variables properly documented with usage comments
- Western font ("Rye") imports and applies successfully
- Font renders consistently across Chrome, Firefox, Safari, Edge
- Fallback fonts work if web font fails to load

---

### Asset Integration and SVG Icons

#### Task Group 2: SVG Horse Icons Integration
**Assigned implementer:** ui-designer
**Dependencies:** Task Group 1
**Complexity:** Medium
**Estimated effort:** 1-2 cycles

- [x] 2.0 Complete SVG asset integration
  - [x] 2.1 Write 2-8 focused tests for SVG icon rendering
    - Limit to 2-8 highly focused tests maximum
    - Test only critical SVG behaviors (e.g., correct icon renders for player1/player2, correct color applied)
    - Verify SVGs scale properly within cells
    - Skip exhaustive testing of all edge cases and SVG attributes
  - [x] 2.2 Copy SVG files to project assets directory
    - Create directory: `src/assets/icons/` if it doesn't exist
    - Copy `planning/visuals/player-1-horse.svg` to `src/assets/icons/player-1-horse.svg`
    - Copy `planning/visuals/player-2-horse.svg` to `src/assets/icons/player-2-horse.svg`
    - Verify SVGs have proper viewBox attributes for aspect ratio preservation
    - Optimize SVG markup (remove unnecessary metadata, comments)
  - [x] 2.3 Modify GameCell.vue to render SVG icons instead of text
    - Import SVG files in script setup section
    - Remove existing markerChar computed property (currently returns 'H')
    - Update template to conditionally render SVG component instead of text span
    - Create computed property to determine which SVG to render based on props.value
    - Replace `span.marker` with inline SVG or component rendering logic
    - Ensure SVG is only rendered when cell is occupied (isOccupied is true)
  - [x] 2.4 Apply horse theme colors to SVG icons via CSS
    - Update markerColor computed property:
      - Return `$chestnut` (#A0522D) for player1
      - Return `$palomino` (#DAA520) for player2
    - Apply fill color to SVG via style binding: `:style="{ fill: markerColor }"`
    - Ensure SVG inherits color properly (remove hardcoded fill="#000000" from SVG markup)
  - [x] 2.5 Style SVG icons for proper sizing and scaling
    - Set SVG dimensions to 60-70% of cell size (matching existing marker proportions)
    - Add CSS to maintain aspect ratio: ensure SVGs use viewBox properly
    - Ensure SVGs scale responsively at mobile, tablet, and desktop viewports
    - Verify minimum size remains readable on smallest mobile screens (320px)
    - Test SVG rendering in cell alongside existing winning cell animation
  - [x] 2.6 Update ARIA labels for accessibility
    - Modify ariaLabel computed property to use "Rider 1" and "Rider 2" instead of "Player 1" and "Player 2"
    - Example: `Cell ${cellNumber}, Rider ${riderNumber}` or `Cell ${cellNumber}, empty`
    - Ensure screen readers announce "Rider" terminology correctly
  - [x] 2.7 Ensure SVG icon tests pass
    - Run ONLY the 2-8 tests written in 2.1
    - Verify correct SVG renders for player1 and player2
    - Verify chestnut and palomino colors apply correctly
    - Verify SVGs scale at different viewport sizes
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 2.1 pass
- SVG files copied to `src/assets/icons/` directory
- GameCell.vue renders horse head SVG for player1 with chestnut color
- GameCell.vue renders full horse SVG for player2 with palomino color
- SVGs scale properly within cells at all viewport sizes (320px - 1920px+)
- ARIA labels updated to "Rider 1" and "Rider 2"
- SVG icons maintain aspect ratio and visual clarity
- Existing click handlers and keyboard navigation work unchanged

---

### Component Visual Theme Implementation

#### Task Group 3: Component Styling and Theme Application
**Assigned implementer:** ui-designer
**Dependencies:** Task Groups 1 and 2
**Complexity:** Medium-High
**Estimated effort:** 2 cycles

- [x] 3.0 Complete component visual theme
  - [x] 3.1 Write 2-8 focused tests for visual theme elements
    - Limit to 2-8 highly focused tests maximum
    - Test only critical visual behaviors (e.g., pastoral background renders, fence grid styling appears, "Rider" labels display)
    - Verify responsive design maintains layout
    - Skip exhaustive testing of all CSS properties and states
  - [x] 3.2 Create pastoral background design
    - Apply illustrated/painted pastoral background (not photographic)
    - Option A: Use CSS gradient for painted sky-to-grass effect:
      - Apply to `.app` container in App.vue
      - Gradient: `background: linear-gradient(to bottom, $sky-blue-light 0%, $sky-blue 30%, $pasture-green-dark 70%, $pasture-green 100%)`
      - Use `background-attachment: fixed` for parallax effect
    - Option B: If using illustrated background image:
      - Create or source optimized SVG/PNG pastoral illustration (under 200KB)
      - Place in `src/assets/images/` directory
      - Apply via CSS: `background-image: url('@/assets/images/pastoral-background.svg')`
      - Use `background-size: cover` and `background-position: center`
    - Ensure background doesn't interfere with game board contrast or layout
    - Test background responsiveness across mobile, tablet, desktop
  - [x] 3.3 Transform GameBoard grid to rustic wood fence styling
    - Modify `.game-board` styling in GameBoard.vue
    - Apply fence wood colors to grid gaps to simulate fence boards
    - Option A: Use border/box-shadow for fence texture:
      - Apply `box-shadow` with `$fence-wood-light` and `$fence-wood-dark` for dimensional effect
      - Consider inset shadows or border styling on cells for fence appearance
    - Option B: Use background pattern or gradient on grid gaps:
      - Style grid gap area with wood grain gradient effect
      - Use `$fence-wood-light` and `$fence-wood-dark` for wood texture simulation
    - Maintain clear cell boundaries (5% gap on desktop, 4% on mobile) for usability
    - Ensure fence aesthetic doesn't reduce gameplay clarity
    - Test fence styling at mobile, tablet, and desktop viewports
  - [x] 3.4 Update GameBoard player labels and turn indicator
    - Modify `currentPlayerDisplay` computed property in GameBoard.vue:
      - Change "Player 1's Turn" to "Rider 1's Turn"
      - Change "Player 1 Wins!" to "Rider 1 Wins!"
      - Change "Player 2's Turn" to "Rider 2's Turn"
      - Change "Player 2 Wins!" to "Rider 2 Wins!"
      - Keep "It's a Draw!" unchanged
    - Apply western typography to `.turn-indicator` class (inherits from body font-family)
    - Verify turn indicator text remains readable and properly centered
    - Test turn indicator responsive sizing (1.5rem desktop, 1.25rem mobile)
  - [x] 3.5 Style New Game button with western aesthetic
    - Apply western typography to `.new-game-button` (inherits from body font-family)
    - Consider additional western styling options:
      - Option A: Wood-style button with border using `$fence-wood-dark`
      - Option B: Rope border effect using CSS border styling
      - Option C: Keep simple with existing green background but enhance with western font
    - Maintain accessibility: minimum 44x44px touch target, clear focus indicator
    - Ensure button remains easily clickable and visually distinct
    - Test button styling at mobile, tablet, desktop viewports
  - [x] 3.6 Apply western typography throughout App.vue
    - Ensure h1 "Horse Tic-Tac-Toe" uses western font (applied via body font-family)
    - Verify font renders at correct sizes: 2.5rem desktop, 2rem mobile
    - Test typography legibility across all text elements
    - Ensure font loading doesn't cause layout shift (font-display: swap)
  - [x] 3.7 Ensure winning cell animation works with new theme
    - Verify existing gold highlight (#FFD700) and pulse animation still triggers on win
    - Test that gold color provides sufficient contrast with SVG horse icons
    - Ensure pulse animation keyframes work unchanged with new theme
    - Verify winning cells are clearly distinguishable from non-winning cells
  - [x] 3.8 Test responsive design across all breakpoints
    - Test mobile viewport: 320px - 768px
      - Verify SVG icons scale properly
      - Confirm touch targets meet 44x44px minimum
      - Check background renders without distortion
    - Test tablet viewport: 769px - 1024px
      - Verify layout maintains proper proportions
      - Test fence grid styling clarity
    - Test desktop viewport: 1025px+
      - Verify max-width constraints on game board
      - Test all visual elements at large screen sizes
    - Test on actual devices: iPhone, iPad, Android phone
  - [x] 3.9 Ensure component theme tests pass
    - Run ONLY the 2-8 tests written in 3.1
    - Verify pastoral background renders correctly
    - Verify fence grid styling appears as intended
    - Verify "Rider" labels display in turn indicator
    - Verify responsive layout maintains integrity
    - Do NOT run the entire test suite at this stage

**Acceptance Criteria:**
- The 2-8 tests written in 3.1 pass
- Pastoral background (gradient or image) displays without layout interference
- Grid gaps styled to resemble rustic wood fence boards
- All "Player" references changed to "Rider" in turn indicator and win messages
- Western typography ("Rye" font) applied to all text elements
- New Game button styled with western aesthetic
- Winning cell gold highlight and pulse animation work unchanged
- Responsive design verified at mobile (320px-768px), tablet (769px-1024px), desktop (1025px+)
- All interactive elements maintain accessibility (keyboard nav, focus indicators, ARIA labels)
- Theme is cohesive and visually engaging without disrupting gameplay

---

### Testing and Verification

#### Task Group 4: Strategic Testing and Gap Analysis
**Assigned implementer:** testing-engineer
**Dependencies:** Task Groups 1, 2, and 3
**Complexity:** Medium
**Estimated effort:** 1-2 cycles

- [x] 4.0 Review existing tests and fill critical gaps only
  - [x] 4.1 Review tests from Task Groups 1-3
    - Review the 2-8 tests written by ui-designer for design system (Task 1.1)
    - Review the 2-8 tests written by ui-designer for SVG icons (Task 2.1)
    - Review the 2-8 tests written by ui-designer for component theme (Task 3.1)
    - Total existing tests: approximately 6-24 tests
    - Identify which aspects of the horse theme feature are already covered
  - [x] 4.2 Analyze test coverage gaps for THIS feature only
    - Focus ONLY on gaps related to horse theme design system requirements
    - Identify critical workflows that lack coverage:
      - End-to-end game flow with horse icons (play full game, verify win with themed icons)
      - Cross-browser visual regression (SVG rendering, font loading)
      - Accessibility compliance (color contrast, ARIA labels, keyboard navigation with new theme)
      - Responsive behavior integration (all theme elements working together at different viewports)
    - Prioritize integration points between design system, SVG icons, and component styling
    - Do NOT assess entire application test coverage
    - Do NOT focus on unit test gaps already covered by ui-designer tests
  - [x] 4.3 Write up to 10 additional strategic tests maximum
    - Add maximum of 10 new tests to fill identified critical gaps
    - Focus on integration and end-to-end workflows:
      - Test full game play-through with horse icons and theme (click cells, verify icons render, trigger win, verify gold highlight)
      - Test responsive theme integration (verify all theme elements scale together at mobile/tablet/desktop)
      - Test accessibility integration (keyboard navigation through themed game, screen reader announcements with "Rider" labels)
      - Test cross-browser visual consistency (SVG rendering, font loading in Chrome/Firefox/Safari/Edge)
      - Test theme preservation during game state changes (new game reset, turn switching with themed labels)
    - Skip edge cases, exhaustive validation tests, and performance tests unless business-critical
    - Do NOT write comprehensive coverage for all scenarios
  - [x] 4.4 Run feature-specific tests only
    - Run ONLY tests related to horse theme design system feature
    - Expected total: approximately 16-34 tests maximum (6-24 from ui-designer + up to 10 from testing-engineer)
    - Verify critical workflows pass:
      - SVG horse icons render correctly for both players with correct colors
      - Pastoral background displays without layout issues
      - Wood fence grid styling appears as intended
      - Western typography loads and displays correctly
      - "Rider" labels display in turn indicator and win messages
      - Game functionality preserved (win detection, turn switching, new game reset)
      - Responsive design works at mobile, tablet, desktop
      - Accessibility maintained (ARIA labels, keyboard nav, focus indicators)
    - Do NOT run the entire application test suite
  - [x] 4.5 Document any visual regression findings
    - Create simple checklist of visual elements to manually verify:
      - Horse head icon (chestnut) displays for Rider 1
      - Full horse icon (palomino) displays for Rider 2
      - Pastoral background visible and non-distracting
      - Wood fence grid creates rustic appearance
      - Western font loads on h1, turn indicator, button
      - Gold highlight appears on winning cells with pulse animation
    - Note any browser-specific rendering differences for SVGs or fonts
    - Document any responsive layout issues at specific breakpoints

**Acceptance Criteria:**
- All feature-specific tests pass (approximately 16-34 tests total)
- Critical user workflows for horse theme feature are covered:
  - Complete game playthrough with themed icons and visuals
  - Responsive behavior across mobile, tablet, desktop
  - Accessibility compliance with new theme
  - Cross-browser visual consistency
- No more than 10 additional tests added by testing-engineer
- Testing focused exclusively on horse theme design system requirements
- Visual regression checklist created for manual verification
- All existing game functionality confirmed to work identically (win detection, turn management, draw detection)

---

## Execution Order

Recommended implementation sequence:

1. **Task Group 1: Design System Foundation** (1 cycle)
   - Establishes color palette and typography foundation
   - Can be implemented and tested independently
   - Provides variables needed by subsequent groups

2. **Task Group 2: SVG Icons Integration** (1-2 cycles)
   - Depends on color variables from Task Group 1
   - Integrates horse icons into GameCell component
   - Can be implemented while Task Group 3 is in progress (parallel work possible)

3. **Task Group 3: Component Theme Application** (2 cycles)
   - Depends on both Task Groups 1 and 2
   - Applies comprehensive visual theme across all components
   - Largest task group with most visual integration work

4. **Task Group 4: Strategic Testing** (1-2 cycles)
   - Depends on completion of Task Groups 1, 2, and 3
   - Reviews all tests and fills critical gaps
   - Final verification of feature completeness

**Total Estimated Timeline:** 5-7 implementation cycles

---

## Implementation Notes

### Key Constraints
- **Preserve all existing functionality:** Game logic, win detection, turn management must work identically
- **Maintain responsive design:** All theme elements must work at mobile (320px+), tablet, and desktop viewports
- **Accessibility non-negotiable:** WCAG 2.1 Level AA compliance, keyboard navigation, ARIA labels, minimum 44x44px touch targets
- **Test strategically:** Maximum ~34 tests for this feature (6-24 from ui-designer + up to 10 from testing-engineer)
- **Follow existing patterns:** Use Stylus for styling, Vue.js composition API, Pug templates

### Visual Design References
- SVG Assets: `planning/visuals/player-1-horse.svg` (horse head profile), `planning/visuals/player-2-horse.svg` (full horse silhouette)
- Color Palette: Defined in Task 1.2 (chestnut, palomino, fence wood tones, pastoral background colors)
- Typography: "Rye" western-style font from Google Fonts
- Background: Illustrated/painted pastoral scene (CSS gradient or image)

### Technical Considerations
- **SVG Integration:** Ensure viewBox attributes preserve aspect ratio; apply fill color via CSS
- **Web Font Loading:** Use preconnect for performance; define fallback stack; test font-display behavior
- **CSS Grid Styling:** Fence effect applied to grid gaps; maintain cell boundary clarity
- **Responsive Assets:** SVGs scale via CSS; background uses cover/center for responsiveness
- **Browser Compatibility:** Test in Chrome, Firefox, Safari, Edge for SVG and font rendering

### Reusable Patterns from Existing Code
- Color variable system in `variables.styl`: Extend with new theme colors
- Component-scoped Stylus styling: Continue pattern in GameCell.vue, GameBoard.vue, App.vue
- Responsive breakpoints: Use existing `$mobile-max` (768px) and `$desktop-min` (769px)
- Accessibility features: Maintain existing ARIA roles, keyboard handlers, focus indicators
- Winning cell animation: Keep existing `@keyframes winning-pulse` and gold highlight unchanged

### Success Metrics
- Visual cohesion: Horse theme immediately recognizable and charming
- Functional preservation: All existing tests pass; game logic unchanged
- User experience: Clear visual distinction between Rider 1 and Rider 2; theme enhances gameplay
- Code quality: Design system well-documented; components clean and readable
- Accessibility: WCAG compliance maintained; keyboard navigation works; screen readers announce correctly
- Performance: No negative impact from new assets or styling
