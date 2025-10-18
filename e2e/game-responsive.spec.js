import { test, expect } from '@playwright/test'

/**
 * E2E tests for responsive layout verification
 * Tests that the game board renders correctly at different breakpoints
 */
test.describe('Responsive Layout', () => {
  test('game board renders correctly on mobile (375px)', async ({ page }) => {
    // Set viewport to mobile size
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Verify board is visible and interactive
    const board = page.locator('.game-board')
    await expect(board).toBeVisible()

    // Verify all 9 cells are rendered and visible
    const cells = page.locator('.game-cell')
    await expect(cells).toHaveCount(9)

    // Verify cells meet minimum touch target size (44x44px)
    const firstCell = cells.first()
    const boundingBox = await firstCell.boundingBox()
    expect(boundingBox.width).toBeGreaterThanOrEqual(44)
    expect(boundingBox.height).toBeGreaterThanOrEqual(44)

    // Verify turn indicator is visible and readable
    const turnIndicator = page.locator('.turn-indicator')
    await expect(turnIndicator).toBeVisible()
    await expect(turnIndicator).toContainText("Player 1's Turn")
  })

  test('game board renders correctly on tablet (768px)', async ({ page }) => {
    // Set viewport to tablet size
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/')

    // Verify board is visible
    const board = page.locator('.game-board')
    await expect(board).toBeVisible()

    // Verify all cells are clickable
    const cells = page.locator('.game-cell')
    await expect(cells).toHaveCount(9)

    // Test interaction on tablet
    await cells.first().click()
    const turnIndicator = page.locator('.turn-indicator')
    await expect(turnIndicator).toContainText("Player 2's Turn")
  })

  test('game board renders correctly on desktop (1920px)', async ({ page }) => {
    // Set viewport to desktop size
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/')

    // Verify board is centered with max-width
    const boardContainer = page.locator('.game-board-container')
    await expect(boardContainer).toBeVisible()

    // Verify board has maximum width constraint
    const board = page.locator('.game-board')
    const boundingBox = await board.boundingBox()
    expect(boundingBox.width).toBeLessThanOrEqual(600)

    // Verify cells are properly sized
    const cells = page.locator('.game-cell')
    await expect(cells).toHaveCount(9)
  })

  test('board scales proportionally across breakpoints', async ({ page }) => {
    // Test at mobile size
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    const board = page.locator('.game-board')
    const mobileBounds = await board.boundingBox()
    const mobileAspectRatio = mobileBounds.width / mobileBounds.height

    // Test at desktop size
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.waitForTimeout(100) // Allow for resize

    const desktopBounds = await board.boundingBox()
    const desktopAspectRatio = desktopBounds.width / desktopBounds.height

    // Verify aspect ratio remains 1:1 (square) across breakpoints
    expect(Math.abs(mobileAspectRatio - 1)).toBeLessThan(0.1)
    expect(Math.abs(desktopAspectRatio - 1)).toBeLessThan(0.1)
  })
})
