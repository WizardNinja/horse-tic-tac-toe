import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameCell from '../GameCell.vue'

describe('GameCell', () => {
  it('renders empty cell correctly', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    expect(wrapper.text()).toBe('')
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('displays white H marker for player1', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    expect(wrapper.text()).toBe('H')
    const button = wrapper.find('button')
    expect(button.classes()).toContain('occupied')
  })

  it('displays black H marker for player2', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player2',
        index: 0
      }
    })

    expect(wrapper.text()).toBe('H')
    const button = wrapper.find('button')
    expect(button.classes()).toContain('occupied')
  })

  it('emits click event when empty cell is clicked', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 3
      }
    })

    wrapper.find('button').trigger('click')
    expect(wrapper.emitted()).toHaveProperty('cellClick')
    expect(wrapper.emitted().cellClick[0]).toEqual([3])
  })

  it('has appropriate aria-label for empty cell', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 5
      }
    })

    const button = wrapper.find('button')
    expect(button.attributes('aria-label')).toBe('Cell 6, empty')
  })

  it('has appropriate aria-label for occupied cell', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 4
      }
    })

    const button = wrapper.find('button')
    expect(button.attributes('aria-label')).toBe('Cell 5, Player 1')
  })
})
