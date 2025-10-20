import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('Complete Game Flows - End to End', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(GameBoard)
  })

  it('completes full flow: play -> win -> reset -> play again -> win differently', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // First game: Player 1 wins with top row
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

    // Verify first win
    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[1].props('isWinningCell')).toBe(true)
    expect(cells[2].props('isWinningCell')).toBe(true)

    // Reset game
    const newGameButton = wrapper.find('.new-game-button')
    await newGameButton.trigger('click')
    await wrapper.vm.$nextTick()

    // Verify reset
    expect(wrapper.text()).toContain("Player 1's Turn")
    cells.forEach(cell => {
      expect(cell.props('value')).toBe(null)
      expect(cell.props('isWinningCell')).toBe(false)
    })

    // Second game: Player 2 wins with diagonal
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 1
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 2
    await wrapper.vm.$nextTick()
    cells[5].vm.$emit('cellClick', 5) // Player 1
    await wrapper.vm.$nextTick()
    cells[6].vm.$emit('cellClick', 6) // Player 2 wins
    await wrapper.vm.$nextTick()

    // Verify second win
    expect(wrapper.text()).toContain('Player 2 Wins!')
    expect(cells[2].props('isWinningCell')).toBe(true)
    expect(cells[4].props('isWinningCell')).toBe(true)
    expect(cells[6].props('isWinningCell')).toBe(true)
  })

  it('completes full flow: play -> draw -> reset -> play again -> win', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // First game: Draw
    const drawMoves = [0, 2, 1, 3, 5, 4, 6, 8, 7]
    for (const move of drawMoves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // Verify draw
    expect(wrapper.text()).toContain("It's a Draw!")
    cells.forEach(cell => {
      expect(cell.props('isWinningCell')).toBe(false)
    })

    // Reset game
    const newGameButton = wrapper.find('.new-game-button')
    await newGameButton.trigger('click')
    await wrapper.vm.$nextTick()

    // Verify reset
    expect(wrapper.text()).toContain("Player 1's Turn")
    cells.forEach(cell => {
      expect(cell.props('value')).toBe(null)
    })

    // Second game: Player 1 wins with middle column
    cells[1].vm.$emit('cellClick', 1) // Player 1
    await wrapper.vm.$nextTick()
    cells[0].vm.$emit('cellClick', 0) // Player 2
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[7].vm.$emit('cellClick', 7) // Player 1 wins
    await wrapper.vm.$nextTick()

    // Verify win
    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(cells[1].props('isWinningCell')).toBe(true)
    expect(cells[4].props('isWinningCell')).toBe(true)
    expect(cells[7].props('isWinningCell')).toBe(true)
  })

  it('prevents keyboard navigation (Enter/Space) on cells during game-over state', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Play until win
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

    expect(wrapper.text()).toContain('Player 1 Wins!')

    // Try to activate empty cell with Enter key - should not work
    await cells[5].trigger('keydown.enter')
    await wrapper.vm.$nextTick()
    expect(cells[5].props('value')).toBe(null) // Cell should remain empty

    // Try to activate empty cell with Space key - should not work
    await cells[7].trigger('keydown.space')
    await wrapper.vm.$nextTick()
    expect(cells[7].props('value')).toBe(null) // Cell should remain empty

    // Verify game is still in won state
    expect(wrapper.text()).toContain('Player 1 Wins!')

    // Verify New Game button exists and can reset
    const newGameButton = wrapper.find('.new-game-button')
    expect(newGameButton.exists()).toBe(true)
    await newGameButton.trigger('click')
    await wrapper.vm.$nextTick()

    // After reset, keyboard should work again
    await cells[5].trigger('keydown.enter')
    await wrapper.vm.$nextTick()
    expect(cells[5].props('value')).toBe('player1') // Cell should now be filled
  })

  it('announces draw message through ARIA live region', async () => {
    const cells = wrapper.findAllComponents(GameCell)
    const turnIndicator = wrapper.find('.turn-indicator')

    // Verify ARIA attributes
    expect(turnIndicator.attributes('aria-live')).toBe('polite')
    expect(turnIndicator.attributes('aria-atomic')).toBe('true')
    expect(turnIndicator.attributes('role')).toBe('status')

    // Initial state
    expect(turnIndicator.text()).toContain("Player 1's Turn")

    // Create draw scenario
    const drawMoves = [0, 2, 1, 3, 5, 4, 6, 8, 7]
    for (const move of drawMoves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // ARIA live region should announce draw
    expect(turnIndicator.text()).toContain("It's a Draw!")
    expect(turnIndicator.attributes('aria-live')).toBe('polite')
    expect(turnIndicator.attributes('aria-atomic')).toBe('true')
  })
})
