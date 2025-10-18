# Testing Documentation

## Overview

This project uses a two-tiered testing approach:
- **Unit/Integration Tests**: Using Vitest and Vue Test Utils
- **E2E Tests**: Using Playwright for browser-based testing

## Test Structure

### Unit & Integration Tests (`src/components/__tests__/`)

Located in `src/components/__tests__/`, these tests verify component behavior in isolation and integration.

#### GameCell.spec.js (6 tests)
Tests the individual cell component:
- Renders empty cell correctly
- Displays white "H" marker for player1
- Displays black "H" marker for player2
- Emits click event when empty cell is clicked
- Has appropriate aria-label for empty cells
- Has appropriate aria-label for occupied cells

#### GameBoard.spec.js (6 tests)
Tests the game board component:
- Renders 9 cells initially
- Displays initial turn indicator for player 1
- Updates board state when empty cell is clicked
- Switches turn after valid move
- Does not allow clicking occupied cells
- Correctly alternates between players

#### Accessibility.spec.js (8 tests)
Tests accessibility features:
- Cells have proper aria-labels
- Aria-labels update dynamically when cells are occupied
- Keyboard navigation works with Enter key
- Keyboard navigation works with Space key
- Turn indicator has aria-live region for screen readers
- Game board has proper ARIA role
- Cells have gridcell role for proper semantics
- Cells have explicit tabindex for keyboard navigation

#### GameIntegration.spec.js (10 tests)
Tests full component integration and workflows:
- Completes a full 9-move game with alternating turns
- Maintains correct game state across multiple turns
- Prevents all occupied cells from being clicked in a multi-move game
- Correctly handles rapid sequential clicks
- Turn indicator updates correctly throughout entire game
- GameBoard correctly communicates with all 9 GameCell components
- Board state remains consistent after multiple failed click attempts
- Handles complex game pattern with strategic moves
- Accessibility features work throughout complete game flow
- Verifies all cells have consistent behavior patterns

**Total Unit/Integration Tests: 30**

### E2E Tests (`e2e/`)

Located in `e2e/`, these tests verify the application in a real browser environment across multiple viewports.

#### Configuration
E2E tests run on 3 different viewport configurations:
- **Mobile**: 375×667px
- **Tablet**: 768×1024px
- **Desktop**: 1920×1080px

Each test runs across all 3 viewports, resulting in 42 total test executions (14 unique tests × 3 viewports).

#### game-full-workflow.spec.js (4 tests)
Tests complete game scenarios:
- Completes a full 9-move game in browser
- Keyboard navigation works end-to-end
- Game state persists across rapid interactions
- Prevents clicking occupied cells in live browser

#### game-responsive.spec.js (4 tests)
Tests responsive layout:
- Game board renders correctly on mobile (375px)
- Game board renders correctly on tablet (768px)
- Game board renders correctly on desktop (1920px)
- Board scales proportionally across breakpoints

#### game-visual-states.spec.js (6 tests)
Tests visual states and CSS:
- Empty cells show hover state on mouse hover
- Occupied cells do not show hover state
- Cells show focus indicator on keyboard navigation
- Markers display with correct colors
- Occupied cells display grass green background
- Cursor changes appropriately for empty vs occupied cells

**Total E2E Test Executions: 42 (14 unique tests × 3 viewports)**

## Running Tests

### Run All Unit Tests
```bash
npm test
```

This runs all unit and integration tests using Vitest. Tests run in watch mode by default for development.

### Run Unit Tests Once (CI mode)
```bash
npm test -- --run
```

### Run E2E Tests
```bash
npm run test:e2e
```

This runs Playwright tests in headless mode across all configured viewports.

### Run E2E Tests with UI
```bash
npm run test:e2e:ui
```

Opens Playwright's interactive UI for debugging and exploring tests.

### Run E2E Tests in Headed Mode
```bash
npm run test:e2e:headed
```

Runs tests with visible browser windows for debugging.

### Run All Tests
```bash
npm run test:all
```

Runs both unit tests and E2E tests sequentially.

### Run Specific Test File
```bash
# Unit test
npm test -- src/components/__tests__/GameCell.spec.js

# E2E test
npm run test:e2e -- e2e/game-full-workflow.spec.js
```

### Run Tests Matching a Pattern
```bash
# Run all tests with "accessibility" in the name
npm test -- --grep accessibility

# Run specific E2E test
npm run test:e2e -- --grep "keyboard navigation"
```

## Test Coverage

### Critical User Workflows Covered

✅ **Complete Game Flow**
- Full 9-move game from start to finish
- Turn switching consistency throughout game
- Board state persistence during gameplay

✅ **Interactive Behaviors**
- Click to place markers
- Prevent clicking occupied cells
- Rapid sequential interactions

✅ **Responsive Layout**
- Mobile viewport (375px)
- Tablet viewport (768px)
- Desktop viewport (1920px)
- Proportional scaling across breakpoints

✅ **Accessibility**
- Keyboard navigation (Tab, Enter, Space)
- ARIA labels and live regions
- Focus indicators
- Screen reader support

✅ **Visual States**
- Hover states on empty cells
- Color contrast for markers
- Background color changes
- Cursor states

## Test Dependencies

### Required Packages
- `vitest`: Test runner for unit tests
- `@vue/test-utils`: Vue component testing utilities
- `@playwright/test`: E2E testing framework
- `happy-dom`: DOM environment for Vitest

### Setup Requirements
1. Install dependencies: `npm install`
2. For E2E tests, the dev server must be running (handled automatically by Playwright config)

## Continuous Integration

When running in CI environments:
- E2E tests will retry failed tests up to 2 times
- Test reports are generated in HTML format
- The `forbidOnly` flag prevents accidentally committed `.only()` tests from passing

## Debugging Tests

### Debug Unit Tests
```bash
# Run tests with verbose output
npm test -- --reporter=verbose

# Run a single test file in watch mode
npm test -- GameCell.spec.js
```

### Debug E2E Tests
```bash
# Run with UI for step-by-step debugging
npm run test:e2e:ui

# Run in headed mode to see browser
npm run test:e2e:headed

# View last test report
npx playwright show-report
```

### Common Issues

**Issue**: E2E tests fail with timeout
- **Solution**: Increase timeout in `playwright.config.js` or ensure dev server starts successfully

**Issue**: Tests fail on different viewports
- **Solution**: Check responsive CSS media queries and ensure proper viewport handling

**Issue**: Accessibility tests fail
- **Solution**: Verify ARIA attributes are present and screen reader announcements are configured

## Test Maintenance

### Adding New Tests

1. **Unit Tests**: Add to `src/components/__tests__/[ComponentName].spec.js`
2. **E2E Tests**: Add to `e2e/[feature-name].spec.js`

### Test Naming Conventions
- Use descriptive names that explain what is being tested
- Format: `it('should [expected behavior] when [condition]')`
- Group related tests using `describe()` blocks

### Best Practices
- Test behavior, not implementation details
- Keep tests focused and independent
- Mock external dependencies in unit tests
- Use E2E tests for critical user workflows
- Maintain fast execution times for unit tests

## Coverage Goals

Current test coverage focuses on:
- ✅ Critical user workflows (100% covered)
- ✅ Accessibility requirements (100% covered)
- ✅ Responsive layout (100% covered)
- ✅ Component integration (100% covered)

## Future Testing Considerations

When additional features are implemented:
- Add tests for win/draw detection logic
- Add tests for game reset functionality
- Add tests for player name customization
- Add performance benchmarks if needed
- Add visual regression tests for horse SVG graphics
