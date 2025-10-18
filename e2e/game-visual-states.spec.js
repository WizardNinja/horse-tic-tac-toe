import { test, expect } from '@playwright/test'

/**
 * E2E tests for visual state verification
 * Tests hover states, focus indicators, and CSS classes
 */
test.describe('Visual States and Interactions', () => {
  test('empty cells show hover state on mouse hover', async ({ page }) => {
    await page.goto('/')

    const firstCell = page.locator('.game-cell').first()

    // Get initial background color
    const initialBgColor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    // Hover over the cell
    await firstCell.hover()

    // Get hover background color
    const hoverBgColor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    // Background should change on hover (dirt brown to grass green)
    expect(hoverBgColor).not.toBe(initialBgColor)
  })

  test('occupied cells do not show hover state', async ({ page }) => {
    await page.goto('/')

    const firstCell = page.locator('.game-cell').first()

    // Click to occupy the cell
    await firstCell.click()

    // Verify cell has occupied class
    await expect(firstCell).toHaveClass(/occupied/)

    // Get background color after occupation
    const occupiedBgColor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    // Hover over occupied cell
    await firstCell.hover()

    // Background should remain the same (no hover effect)
    const hoverBgColor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    expect(hoverBgColor).toBe(occupiedBgColor)
  })

  test('cells show focus indicator on keyboard navigation', async ({ page }) => {
    await page.goto('/')

    const firstCell = page.locator('.game-cell').first()

    // Focus the cell using keyboard
    await firstCell.focus()

    // Check if outline is visible (focus-visible)
    const outline = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).outline
    })

    // Should have an outline when focused
    expect(outline).toBeTruthy()
  })

  test('markers display with correct colors', async ({ page }) => {
    await page.goto('/')

    const cells = page.locator('.game-cell')

    // Player 1 move (white marker)
    await cells.nth(0).click()
    const player1Marker = cells.nth(0).locator('.marker')
    await expect(player1Marker).toBeVisible()

    const player1Color = await player1Marker.evaluate((el) => {
      return window.getComputedStyle(el).color
    })
    // White color: rgb(255, 255, 255)
    expect(player1Color).toBe('rgb(255, 255, 255)')

    // Player 2 move (black marker)
    await cells.nth(1).click()
    const player2Marker = cells.nth(1).locator('.marker')
    await expect(player2Marker).toBeVisible()

    const player2Color = await player2Marker.evaluate((el) => {
      return window.getComputedStyle(el).color
    })
    // Black color: rgb(0, 0, 0)
    expect(player2Color).toBe('rgb(0, 0, 0)')
  })

  test('occupied cells display grass green background', async ({ page }) => {
    await page.goto('/')

    const firstCell = page.locator('.game-cell').first()

    // Click to occupy cell
    await firstCell.click()

    // Get background color
    const bgColor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).backgroundColor
    })

    // Should be grass green: rgb(124, 179, 66)
    expect(bgColor).toBe('rgb(124, 179, 66)')
  })

  test('cursor changes appropriately for empty vs occupied cells', async ({ page }) => {
    await page.goto('/')

    const cells = page.locator('.game-cell')
    const firstCell = cells.first()
    const secondCell = cells.nth(1)

    // Empty cell should have pointer cursor
    const emptyCursor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).cursor
    })
    expect(emptyCursor).toBe('pointer')

    // Click to occupy first cell
    await firstCell.click()

    // Occupied cell should have not-allowed cursor
    const occupiedCursor = await firstCell.evaluate((el) => {
      return window.getComputedStyle(el).cursor
    })
    expect(occupiedCursor).toBe('not-allowed')

    // Second cell should still have pointer cursor
    const stillEmptyCursor = await secondCell.evaluate((el) => {
      return window.getComputedStyle(el).cursor
    })
    expect(stillEmptyCursor).toBe('pointer')
  })
})
