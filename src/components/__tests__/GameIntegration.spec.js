import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('Game Integration - Full Workflow Tests', () => {
  it('completes a full 9-move game with alternating turns', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Define a complete game sequence
    const moves = [0, 1, 2, 3, 4, 5, 6, 7, 8]
    const expectedPlayers = ['player1', 'player2', 'player1', 'player2', 'player1', 'player2', 'player1', 'player2', 'player1']

    // Execute all 9 moves
    for (let i = 0; i < moves.length; i++) {
      const cellIndex = moves[i]
      cells[cellIndex].vm.$emit('cellClick', cellIndex)
      await wrapper.vm.$nextTick()

      // Verify the cell has the correct player's marker
      expect(cells[cellIndex].props('value')).toBe(expectedPlayers[i])
    }

    // Verify all cells are filled
    const allCells = wrapper.findAllComponents(GameCell)
    allCells.forEach(cell => {
      expect(cell.props('value')).not.toBeNull()
    })
  })

  it('maintains correct game state across multiple turns', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Move sequence with proper turn alternation
    // Player 1: cell 0
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(cells[0].props('value')).toBe('player1')

    // Player 2: cell 1
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    expect(cells[1].props('value')).toBe('player2')

    // Player 1: cell 4
    cells[4].vm.$emit('cellClick', 4)
    await wrapper.vm.$nextTick()
    expect(cells[4].props('value')).toBe('player1')

    // Player 2: cell 5
    cells[5].vm.$emit('cellClick', 5)
    await wrapper.vm.$nextTick()
    expect(cells[5].props('value')).toBe('player2')

    // Verify empty cells remain empty
    expect(cells[2].props('value')).toBeNull()
    expect(cells[3].props('value')).toBeNull()
  })

  it('prevents all occupied cells from being clicked in a multi-move game', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 claims cell 0
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Player 2 claims cell 1
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()

    // Player 1 claims cell 2
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()

    // Try to re-click occupied cells
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()

    // Verify cells haven't changed
    expect(cells[0].props('value')).toBe('player1')
    expect(cells[1].props('value')).toBe('player2')
    expect(cells[2].props('value')).toBe('player1')

    // Turn should still be player2 (no valid moves since clicks on occupied cells)
    expect(wrapper.text()).toContain("Player 2's Turn")
  })

  it('correctly handles rapid sequential clicks', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Simulate rapid clicking
    cells[0].vm.$emit('cellClick', 0)
    cells[1].vm.$emit('cellClick', 1)
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()

    // All moves should be registered
    expect(cells[0].props('value')).toBe('player1')
    expect(cells[1].props('value')).toBe('player2')
    expect(cells[2].props('value')).toBe('player1')
  })

  it('turn indicator updates correctly throughout entire game', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Initial state
    expect(wrapper.text()).toContain("Player 1's Turn")

    // First move
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain("Player 2's Turn")

    // Second move
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Third move
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain("Player 2's Turn")

    // Fourth move
    cells[3].vm.$emit('cellClick', 3)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain("Player 1's Turn")
  })

  it('GameBoard correctly communicates with all 9 GameCell components', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Verify all cells are rendered
    expect(cells).toHaveLength(9)

    // Verify all cells have correct initial props
    cells.forEach((cell, index) => {
      expect(cell.props('index')).toBe(index)
      expect(cell.props('value')).toBeNull()
    })

    // Click each cell and verify individual responses
    for (let i = 0; i < 9; i++) {
      const expectedPlayer = i % 2 === 0 ? 'player1' : 'player2'
      cells[i].vm.$emit('cellClick', i)
      await wrapper.vm.$nextTick()
      expect(cells[i].props('value')).toBe(expectedPlayer)
    }
  })

  it('board state remains consistent after multiple failed click attempts', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 claims cell 0
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Multiple attempts to click the same cell
    for (let i = 0; i < 5; i++) {
      cells[0].vm.$emit('cellClick', 0)
      await wrapper.vm.$nextTick()
    }

    // Cell should still be player1
    expect(cells[0].props('value')).toBe('player1')
    // Turn should still be player2 (only one successful move)
    expect(wrapper.text()).toContain("Player 2's Turn")
  })

  it('handles complex game pattern with strategic moves', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Simulate a strategic game pattern
    // Player 1: 0, 4, 8 (diagonal)
    // Player 2: 1, 2, 3
    const gameSequence = [
      { cell: 0, player: 'player1' },
      { cell: 1, player: 'player2' },
      { cell: 4, player: 'player1' },
      { cell: 2, player: 'player2' },
      { cell: 8, player: 'player1' },
      { cell: 3, player: 'player2' }
    ]

    for (const move of gameSequence) {
      cells[move.cell].vm.$emit('cellClick', move.cell)
      await wrapper.vm.$nextTick()
      expect(cells[move.cell].props('value')).toBe(move.player)
    }

    // Verify specific cells remain empty
    expect(cells[5].props('value')).toBeNull()
    expect(cells[6].props('value')).toBeNull()
    expect(cells[7].props('value')).toBeNull()
  })

  it('accessibility features work throughout complete game flow', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Verify initial accessibility
    expect(cells[0].find('button').attributes('aria-label')).toBe('Cell 1, empty')
    expect(wrapper.find('.turn-indicator').attributes('aria-live')).toBe('polite')

    // Make a move and verify aria-label updates
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(cells[0].find('button').attributes('aria-label')).toBe('Cell 1, Player 1')

    // Make another move
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    expect(cells[1].find('button').attributes('aria-label')).toBe('Cell 2, Player 2')

    // Verify turn indicator is still accessible
    expect(wrapper.find('.turn-indicator').attributes('aria-live')).toBe('polite')
    expect(wrapper.find('.turn-indicator').attributes('role')).toBe('status')
  })

  it('verifies all cells have consistent behavior patterns', async () => {
    // Test each cell individually with fresh game state
    for (let i = 0; i < 9; i++) {
      const wrapper = mount(GameBoard)
      const cells = wrapper.findAllComponents(GameCell)

      // Click cell i
      cells[i].vm.$emit('cellClick', i)
      await wrapper.vm.$nextTick()

      // Verify cell is occupied by player1 (first move is always player1)
      expect(cells[i].props('value')).toBe('player1')

      // Verify cell has correct aria-label
      expect(cells[i].find('button').attributes('aria-label')).toContain('Player 1')

      // Verify turn switched to player2
      expect(wrapper.text()).toContain("Player 2's Turn")
    }
  })
})
