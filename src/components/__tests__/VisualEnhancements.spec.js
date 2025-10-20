import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('GameBoard - Visual Enhancements', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(GameBoard)
  })

  it('displays New Game button that resets game state when clicked', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Make some moves
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 2
    await wrapper.vm.$nextTick()

    // Verify board has moves
    expect(cells[0].props('value')).toBe('player1')
    expect(cells[1].props('value')).toBe('player2')
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Find and click New Game button
    const newGameButton = wrapper.find('.new-game-button')
    expect(newGameButton.exists()).toBe(true)
    expect(newGameButton.text()).toBe('New Game')

    await newGameButton.trigger('click')
    await wrapper.vm.$nextTick()

    // All cells should be reset
    cells.forEach(cell => {
      expect(cell.props('value')).toBe(null)
    })

    // Should be back to Player 1's turn
    expect(wrapper.text()).toContain("Player 1's Turn")
  })

  it('highlights winning cells when game is won', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 wins with top row (0, 1, 2)
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[3].vm.$emit('cellClick', 3) // Player 2
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 1
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 2
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 1 wins
    await wrapper.vm.$nextTick()

    // Winning cells (0, 1, 2) should have isWinningCell prop set to true
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[1].props('isWinningCell')).toBe(true)
    expect(cells[2].props('isWinningCell')).toBe(true)

    // Non-winning cells should have isWinningCell set to false
    expect(cells[3].props('isWinningCell')).toBe(false)
    expect(cells[4].props('isWinningCell')).toBe(false)
    expect(cells[5].props('isWinningCell')).toBe(false)
  })

  it('does not highlight any cells when game ends in draw', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Create a draw scenario
    const moves = [0, 2, 1, 3, 5, 4, 6, 8, 7]
    for (const move of moves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // Verify it's a draw
    expect(wrapper.text()).toContain("It's a Draw!")

    // No cells should be highlighted
    cells.forEach(cell => {
      expect(cell.props('isWinningCell')).toBe(false)
    })
  })

  it('ensures New Game button resets winning cell highlighting', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 wins with top row
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    cells[3].vm.$emit('cellClick', 3)
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4)
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()

    // Verify winning cells are highlighted
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[1].props('isWinningCell')).toBe(true)
    expect(cells[2].props('isWinningCell')).toBe(true)

    // Click New Game button
    const newGameButton = wrapper.find('.new-game-button')
    await newGameButton.trigger('click')
    await wrapper.vm.$nextTick()

    // All cells should no longer be highlighted
    cells.forEach(cell => {
      expect(cell.props('isWinningCell')).toBe(false)
    })
  })

  it('has proper ARIA attributes for screen reader announcements', () => {
    // Check turn indicator has ARIA live region
    const turnIndicator = wrapper.find('.turn-indicator')
    expect(turnIndicator.attributes('aria-live')).toBe('polite')
    expect(turnIndicator.attributes('aria-atomic')).toBe('true')
    expect(turnIndicator.attributes('role')).toBe('status')
  })

  it('announces win message through ARIA live region', async () => {
    const cells = wrapper.findAllComponents(GameCell)
    const turnIndicator = wrapper.find('.turn-indicator')

    // Initial state
    expect(turnIndicator.text()).toContain("Player 1's Turn")

    // Player 1 wins
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    cells[3].vm.$emit('cellClick', 3)
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4)
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()

    // ARIA live region should announce win
    expect(turnIndicator.text()).toContain('Player 1 Wins!')
    expect(turnIndicator.attributes('aria-live')).toBe('polite')
    expect(turnIndicator.attributes('aria-atomic')).toBe('true')
  })
})
