import { test, expect } from '@playwright/test'

/**
 * E2E tests for complete game workflows
 * Tests full game scenarios from start to finish in a real browser
 */
test.describe('Full Game Workflow', () => {
  test('completes a full 9-move game in browser', async ({ page }) => {
    await page.goto('/')

    // Verify initial state
    const turnIndicator = page.locator('.turn-indicator')
    await expect(turnIndicator).toContainText("Player 1's Turn")

    const cells = page.locator('.game-cell')
    await expect(cells).toHaveCount(9)

    // Execute all 9 moves
    const moves = [0, 1, 2, 3, 4, 5, 6, 7, 8]
    const expectedPlayers = ['Player 1', 'Player 2', 'Player 1', 'Player 2', 'Player 1', 'Player 2', 'Player 1', 'Player 2', 'Player 1']

    for (let i = 0; i < moves.length; i++) {
      const cellIndex = moves[i]
      const cell = cells.nth(cellIndex)

      // Click the cell
      await cell.click()

      // Verify cell now contains marker
      const marker = cell.locator('.marker')
      await expect(marker).toBeVisible()
      await expect(marker).toHaveText('H')

      // Verify cell has occupied class
      await expect(cell).toHaveClass(/occupied/)

      // Verify turn indicator updated (except after last move)
      if (i < moves.length - 1) {
        const nextPlayer = i % 2 === 0 ? "Player 2's Turn" : "Player 1's Turn"
        await expect(turnIndicator).toContainText(nextPlayer)
      }
    }

    // Verify all cells are filled at the end
    for (let i = 0; i < 9; i++) {
      await expect(cells.nth(i).locator('.marker')).toBeVisible()
      await expect(cells.nth(i)).toHaveClass(/occupied/)
    }
  })

  test('keyboard navigation works end-to-end', async ({ page }) => {
    await page.goto('/')

    // Focus first cell and activate with Enter
    await page.keyboard.press('Tab')
    await page.keyboard.press('Enter')

    // Verify first cell is occupied
    const cells = page.locator('.game-cell')
    await expect(cells.first().locator('.marker')).toBeVisible()

    // Navigate to second cell and activate with Space
    await page.keyboard.press('Tab')
    await page.keyboard.press('Space')

    // Verify second cell is occupied
    await expect(cells.nth(1).locator('.marker')).toBeVisible()

    // Verify turn indicator updated
    const turnIndicator = page.locator('.turn-indicator')
    await expect(turnIndicator).toContainText("Player 1's Turn")
  })

  test('game state persists across rapid interactions', async ({ page }) => {
    await page.goto('/')

    const cells = page.locator('.game-cell')

    // Rapid sequential clicks
    await cells.nth(0).click()
    await cells.nth(1).click()
    await cells.nth(2).click()
    await cells.nth(3).click()
    await cells.nth(4).click()

    // Wait a moment for all state updates
    await page.waitForTimeout(100)

    // Verify all clicked cells are occupied with correct alternating players
    await expect(cells.nth(0).locator('.marker')).toBeVisible()
    await expect(cells.nth(1).locator('.marker')).toBeVisible()
    await expect(cells.nth(2).locator('.marker')).toBeVisible()
    await expect(cells.nth(3).locator('.marker')).toBeVisible()
    await expect(cells.nth(4).locator('.marker')).toBeVisible()

    // Verify markers have correct colors (white/black alternating)
    const marker0Color = await cells.nth(0).locator('.marker').evaluate(el => getComputedStyle(el).color)
    const marker1Color = await cells.nth(1).locator('.marker').evaluate(el => getComputedStyle(el).color)

    expect(marker0Color).toBe('rgb(255, 255, 255)') // Player 1 - white
    expect(marker1Color).toBe('rgb(0, 0, 0)') // Player 2 - black
  })

  test('prevents clicking occupied cells in live browser', async ({ page }) => {
    await page.goto('/')

    const cells = page.locator('.game-cell')
    const firstCell = cells.first()

    // Player 1 clicks first cell
    await firstCell.click()
    await expect(firstCell.locator('.marker')).toBeVisible()

    // Verify turn switched to Player 2
    const turnIndicator = page.locator('.turn-indicator')
    await expect(turnIndicator).toContainText("Player 2's Turn")

    // Try to click the same cell multiple times
    await firstCell.click()
    await firstCell.click()
    await firstCell.click()

    // Turn should still be Player 2 (no invalid moves processed)
    await expect(turnIndicator).toContainText("Player 2's Turn")

    // Cell should still have Player 1's marker (white)
    const markerColor = await firstCell.locator('.marker').evaluate(el => getComputedStyle(el).color)
    expect(markerColor).toBe('rgb(255, 255, 255)')
  })
})
