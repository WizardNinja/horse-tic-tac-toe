import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('GameBoard - Game State Infrastructure', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(GameBoard)
  })

  it('detects a win in the top row', async () => {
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

    // Should display win message
    expect(wrapper.text()).toContain('Player 1 Wins!')
  })

  it('detects a draw when board is full with no winner', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Create a draw scenario
    // Final board: P1 P1 P2
    //              P2 P2 P1
    //              P1 P2 P1
    const moves = [0, 2, 1, 3, 5, 4, 6, 8, 7]

    for (const move of moves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // Should display draw message
    expect(wrapper.text()).toContain("It's a Draw!")
  })

  it('prevents moves after game ends with a win', async () => {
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
    cells[2].vm.$emit('cellClick', 2) // Player 1 wins
    await wrapper.vm.$nextTick()

    // Try to make another move
    cells[5].vm.$emit('cellClick', 5)
    await wrapper.vm.$nextTick()

    // Cell 5 should still be empty
    expect(cells[5].props('value')).toBe(null)
  })

  it('resets game state when resetGame is called', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Make some moves
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()

    // Access and call resetGame function
    wrapper.vm.resetGame()
    await wrapper.vm.$nextTick()

    // All cells should be empty
    cells.forEach(cell => {
      expect(cell.props('value')).toBe(null)
    })

    // Should show Player 1's turn
    expect(wrapper.text()).toContain("Player 1's Turn")
  })

  it('transitions from playing to win state correctly', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Initially should be in playing state
    expect(wrapper.text()).toContain("Player 1's Turn")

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

    // Should transition to win state
    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(wrapper.text()).not.toContain("Player 1's Turn")
    expect(wrapper.text()).not.toContain("Player 2's Turn")
  })

  it('checks all winning combinations are defined', () => {
    // Access the component's WINNING_COMBINATIONS constant
    const winningCombinations = wrapper.vm.WINNING_COMBINATIONS

    // Should have exactly 8 winning combinations
    expect(winningCombinations).toHaveLength(8)

    // Verify it includes rows, columns, and diagonals
    expect(winningCombinations).toContainEqual([0, 1, 2]) // Top row
    expect(winningCombinations).toContainEqual([3, 4, 5]) // Middle row
    expect(winningCombinations).toContainEqual([6, 7, 8]) // Bottom row
    expect(winningCombinations).toContainEqual([0, 3, 6]) // Left column
    expect(winningCombinations).toContainEqual([1, 4, 7]) // Center column
    expect(winningCombinations).toContainEqual([2, 5, 8]) // Right column
    expect(winningCombinations).toContainEqual([0, 4, 8]) // Diagonal TL to BR
    expect(winningCombinations).toContainEqual([2, 4, 6]) // Diagonal TR to BL
  })
})
