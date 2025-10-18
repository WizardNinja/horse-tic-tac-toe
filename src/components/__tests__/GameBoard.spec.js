import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('GameBoard', () => {
  it('renders 9 cells initially', () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)
    expect(cells).toHaveLength(9)
  })

  it('displays initial turn indicator for player 1', () => {
    const wrapper = mount(GameBoard)
    expect(wrapper.text()).toContain("Player 1's Turn")
  })

  it('updates board state when empty cell is clicked', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Click first cell
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Wait for next tick to ensure reactivity updates
    expect(cells[0].props('value')).toBe('player1')
  })

  it('switches turn after valid move', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Initial turn should be player 1
    expect(wrapper.text()).toContain("Player 1's Turn")

    // Click first cell
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Turn should switch to player 2
    expect(wrapper.text()).toContain("Player 2's Turn")
  })

  it('does not allow clicking occupied cells', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 clicks first cell
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Player 2 tries to click same cell
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Cell should still be player1, not player2
    expect(cells[0].props('value')).toBe('player1')

    // Turn should still be player 2 (didn't switch)
    expect(wrapper.text()).toContain("Player 2's Turn")
  })

  it('correctly alternates between players', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 clicks cell 0
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()
    expect(cells[0].props('value')).toBe('player1')

    // Player 2 clicks cell 1
    cells[1].vm.$emit('cellClick', 1)
    await wrapper.vm.$nextTick()
    expect(cells[1].props('value')).toBe('player2')

    // Player 1 clicks cell 2
    cells[2].vm.$emit('cellClick', 2)
    await wrapper.vm.$nextTick()
    expect(cells[2].props('value')).toBe('player1')
  })
})
