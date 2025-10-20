import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('Complete Win Detection - All 8 Winning Combinations', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(GameBoard)
  })

  it('detects win in middle row (3, 4, 5)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 wins with middle row
    cells[3].vm.$emit('cellClick', 3) // Player 1
    await wrapper.vm.$nextTick()
    cells[0].vm.$emit('cellClick', 0) // Player 2
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 1
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 2
    await wrapper.vm.$nextTick()
    cells[5].vm.$emit('cellClick', 5) // Player 1 wins
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(cells[3].props('isWinningCell')).toBe(true)
    expect(cells[4].props('isWinningCell')).toBe(true)
    expect(cells[5].props('isWinningCell')).toBe(true)
  })

  it('detects win in bottom row (6, 7, 8)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 2 wins with bottom row
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[6].vm.$emit('cellClick', 6) // Player 2
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 1
    await wrapper.vm.$nextTick()
    cells[7].vm.$emit('cellClick', 7) // Player 2
    await wrapper.vm.$nextTick()
    cells[3].vm.$emit('cellClick', 3) // Player 1
    await wrapper.vm.$nextTick()
    cells[8].vm.$emit('cellClick', 8) // Player 2 wins
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Player 2 Wins!')
    expect(cells[6].props('isWinningCell')).toBe(true)
    expect(cells[7].props('isWinningCell')).toBe(true)
    expect(cells[8].props('isWinningCell')).toBe(true)
  })

  it('detects win in left column (0, 3, 6)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 wins with left column
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 2
    await wrapper.vm.$nextTick()
    cells[3].vm.$emit('cellClick', 3) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[6].vm.$emit('cellClick', 6) // Player 1 wins
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[3].props('isWinningCell')).toBe(true)
    expect(cells[6].props('isWinningCell')).toBe(true)
  })

  it('detects win in right column (2, 5, 8)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 2 wins with right column
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 1
    await wrapper.vm.$nextTick()
    cells[5].vm.$emit('cellClick', 5) // Player 2
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 1
    await wrapper.vm.$nextTick()
    cells[8].vm.$emit('cellClick', 8) // Player 2 wins
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Player 2 Wins!')
    expect(cells[2].props('isWinningCell')).toBe(true)
    expect(cells[5].props('isWinningCell')).toBe(true)
    expect(cells[8].props('isWinningCell')).toBe(true)
  })

  it('detects win in diagonal top-left to bottom-right (0, 4, 8)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 1 wins with main diagonal
    cells[0].vm.$emit('cellClick', 0) // Player 1
    await wrapper.vm.$nextTick()
    cells[1].vm.$emit('cellClick', 1) // Player 2
    await wrapper.vm.$nextTick()
    cells[4].vm.$emit('cellClick', 4) // Player 1
    await wrapper.vm.$nextTick()
    cells[2].vm.$emit('cellClick', 2) // Player 2
    await wrapper.vm.$nextTick()
    cells[8].vm.$emit('cellClick', 8) // Player 1 wins
    await wrapper.vm.$nextTick()

    expect(wrapper.text()).toContain('Player 1 Wins!')
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[4].props('isWinningCell')).toBe(true)
    expect(cells[8].props('isWinningCell')).toBe(true)
  })

  it('detects win in diagonal top-right to bottom-left (2, 4, 6)', async () => {
    const cells = wrapper.findAllComponents(GameCell)

    // Player 2 wins with anti-diagonal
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

    expect(wrapper.text()).toContain('Player 2 Wins!')
    expect(cells[2].props('isWinningCell')).toBe(true)
    expect(cells[4].props('isWinningCell')).toBe(true)
    expect(cells[6].props('isWinningCell')).toBe(true)
  })
})
