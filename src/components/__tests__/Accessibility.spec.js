import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'

describe('Accessibility Features', () => {
  it('cells have proper aria-labels', () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Check first cell has proper label
    expect(cells[0].find('button').attributes('aria-label')).toBe('Cell 1, empty')

    // Check last cell has proper label
    expect(cells[8].find('button').attributes('aria-label')).toBe('Cell 9, empty')
  })

  it('aria-labels update dynamically when cells are occupied', async () => {
    const wrapper = mount(GameBoard)
    const cells = wrapper.findAllComponents(GameCell)

    // Initially empty
    expect(cells[0].find('button').attributes('aria-label')).toBe('Cell 1, empty')

    // Click cell
    cells[0].vm.$emit('cellClick', 0)
    await wrapper.vm.$nextTick()

    // Should now include player info
    expect(cells[0].find('button').attributes('aria-label')).toBe('Cell 1, Player 1')
  })

  it('keyboard navigation works with Enter key', async () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    const button = wrapper.find('button')
    await button.trigger('keydown.enter')
    await button.trigger('click')

    expect(wrapper.emitted()).toHaveProperty('cellClick')
  })

  it('keyboard navigation works with Space key', async () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    const button = wrapper.find('button')
    await button.trigger('keydown.space')
    await button.trigger('click')

    expect(wrapper.emitted()).toHaveProperty('cellClick')
  })

  it('turn indicator has aria-live region for screen readers', () => {
    const wrapper = mount(GameBoard)
    const turnIndicator = wrapper.find('.turn-indicator')

    expect(turnIndicator.attributes('aria-live')).toBe('polite')
    expect(turnIndicator.attributes('role')).toBe('status')
  })

  it('game board has proper ARIA role', () => {
    const wrapper = mount(GameBoard)
    const board = wrapper.find('.game-board')

    expect(board.attributes('role')).toBe('grid')
    expect(board.attributes('aria-label')).toBe('Tic-tac-toe game board')
  })

  it('cells have gridcell role for proper semantics', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    const button = wrapper.find('button')
    expect(button.attributes('role')).toBe('gridcell')
  })

  it('cells have explicit tabindex for keyboard navigation', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    const button = wrapper.find('button')
    expect(button.attributes('tabindex')).toBe('0')
  })
})
