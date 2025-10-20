import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('GameBoard - Game Flow Logic', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(GameBoard)
  })

  it('allows valid move sequence during playing state', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 makes first move
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(cells[0].props('value')).toBe('player1')
    expect(wrapper.text()).toContain("Player 2's Turn")

    // Player 2 makes second move
    cells[4].vm.$emit('cellClick', 4)
    await wrapper.vm.$nextTick()
    expect(cells[4].props('value')).toBe('player2')
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Player 1 makes third move
    cells[8].vm.$emit('cellClick', 8)
    await wrapper.vm.$nextTick()
    expect(cells[8].props('value')).toBe('player1')
    expect(wrapper.text()).toContain("Player 2's Turn")
  })

  it('prevents moves after game ends with a win', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Play until Player 1 wins with top row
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

    // Game should be over
    expect(wrapper.text()).toContain('Player 1 Wins!')

    // Attempt to make another move in empty cell
    cells[5].vm.$emit('cellClick', 5)
    await wrapper.vm.$nextTick()

    // Cell should remain empty - move was prevented
    expect(cells[5].props('value')).toBe(null)
  })

  it('prevents moves after game ends with a draw', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Create a draw scenario
    const moves = [0, 2, 1, 3, 5, 4, 6, 8, 7]
    for (const move of moves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // Game should be in draw state
    expect(wrapper.text()).toContain("It's a Draw!")

    // Attempt to click already occupied cell (shouldn't change anything)
    const previousValue = cells[0].props('value')
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Cell value should remain unchanged
    expect(cells[0].props('value')).toBe(previousValue)
  })

  it('completes a full win scenario with Player 2', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 2 wins with middle column (1, 4, 7)
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 2
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 1
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 2
    await wrapper.vm.$nextTick()
    cells[6].vm.$emit('cellClick', 6) // Player 1
    await wrapper.vm.$nextTick()
    cells[7].vm.$emit('cellClick', 7) // Player 2 wins
    await wrapper.vm.$nextTick()

    // Should display Player 2 win message
    expect(wrapper.text()).toContain('Player 2 Wins!')
    expect(wrapper.text()).not.toContain("Player 1's Turn")
    expect(wrapper.text()).not.toContain("Player 2's Turn")
  })

  it('only switches turn when game continues without win or draw', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Initial state
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Player 1 moves
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Turn should switch to Player 2
    expect(wrapper.text()).toContain("Player 2's Turn")

    // Player 2 moves
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()

    // Turn should switch back to Player 1
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Now set up a winning scenario
    cells[3].vm.$emit('cellClick', 3) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[6].vm.$emit('cellClick', 6) // Player 1 wins with left column (0, 3, 6)
    await wrapper.vm.$nextTick()

    // Turn should NOT switch - game is over
    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(wrapper.text()).not.toContain("Turn")
  })

  it('displays appropriate message for each game state', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Playing state - should show current player's turn
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Make one move
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(wrapper.text()).toContain("Player 2's Turn")

    // Reset and test win state
    wrapper.vm.resetGame()
    await wrapper.vm.$nextTick()

    // Play until Player 1 wins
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

    // Win state - should show win message
    expect(wrapper.text()).toContain('Player 1 Wins!')

    // Reset and test draw state
    wrapper.vm.resetGame()
    await wrapper.vm.$nextTick()

    // Create draw
    const drawMoves = [0, 2, 1, 3, 5, 4, 6, 8, 7]
    for (const move of drawMoves) {
      cells[move].vm.$emit('cellClick', move)
      await wrapper.vm.$nextTick()
    }

    // Draw state - should show draw message
    expect(wrapper.text()).toContain("It's a Draw!")
  })
})
