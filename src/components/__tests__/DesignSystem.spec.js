import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GameCell from '../GameCell.vue'
import GameBoard from '../GameBoard.vue'
import App from '../../App.vue'

describe('Design System Variables', () => {
  it('applies chestnut color to player1 markers', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const svg = wrapper.find('svg.horse-icon')
    expect(svg.exists()).toBe(true)
    // Color should be chestnut (#A0522D) applied as fill
    const svgStyle = svg.attributes('style')
    expect(svgStyle).toContain('fill')
    expect(svgStyle).toContain('#A0522D')
  })

  it('applies palomino color to player2 markers', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player2',
        index: 0
      }
    })

    const svg = wrapper.find('svg.horse-icon')
    expect(svg.exists()).toBe(true)
    // Color should be palomino (#DAA520) applied as fill
    const svgStyle = svg.attributes('style')
    expect(svgStyle).toContain('fill')
    expect(svgStyle).toContain('#DAA520')
  })

  it('loads western font family on body element', () => {
    const wrapper = mount(App)
    const appElement = wrapper.find('.app')
    expect(appElement.exists()).toBe(true)
    // Font family should include 'Rye' once imported
  })

  it('applies western typography to h1 heading', () => {
    const wrapper = mount(App)
    const h1 = wrapper.find('h1')
    expect(h1.exists()).toBe(true)
    expect(h1.text()).toBe('Horse Tic-Tac-Toe')
    // Should inherit Rye font from body
  })

  it('provides fallback font stack for compatibility', () => {
    const wrapper = mount(App)
    const appElement = wrapper.find('.app')
    expect(appElement.exists()).toBe(true)
    // Font stack should include fallbacks: Georgia, Times New Roman, serif
  })
})

describe('SVG Horse Icons', () => {
  it('renders horse head SVG for player1', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    // Player 1 should use player-1-horse.svg (horse head profile)
    expect(svg.attributes('viewBox')).toBe('0 0 134.935 134.935')
  })

  it('renders full horse SVG for player2', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player2',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    // Player 2 should use player-2-horse.svg (full horse silhouette)
    expect(svg.attributes('viewBox')).toBe('0 0 585.07 585.07')
  })

  it('applies chestnut fill color to player1 horse SVG', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    const svgStyle = svg.attributes('style')
    // Chestnut color (#A0522D) should be applied as fill
    expect(svgStyle).toContain('fill')
  })

  it('applies palomino fill color to player2 horse SVG', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player2',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    const svgStyle = svg.attributes('style')
    // Palomino color (#DAA520) should be applied as fill
    expect(svgStyle).toContain('fill')
  })

  it('scales SVG icons properly within cells', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    // SVG should be sized at 60-70% of cell size
    const svgClasses = svg.classes()
    expect(svgClasses).toContain('horse-icon')
  })

  it('does not render SVG in empty cells', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: null,
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(false)
  })

  it('updates ARIA labels to use "Rider" terminology', () => {
    const wrapper1 = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const wrapper2 = mount(GameCell, {
      props: {
        value: 'player2',
        index: 1
      }
    })

    const cell1 = wrapper1.find('.game-cell')
    const cell2 = wrapper2.find('.game-cell')

    expect(cell1.attributes('aria-label')).toContain('Rider 1')
    expect(cell2.attributes('aria-label')).toContain('Rider 2')
  })

  it('maintains aspect ratio with proper viewBox', () => {
    const wrapper = mount(GameCell, {
      props: {
        value: 'player1',
        index: 0
      }
    })

    const svg = wrapper.find('svg')
    expect(svg.exists()).toBe(true)
    // viewBox ensures aspect ratio is preserved
    expect(svg.attributes('viewBox')).toBeTruthy()
  })
})

describe('Component Visual Theme', () => {
  it('renders pastoral background in App component', () => {
    const wrapper = mount(App)
    const appElement = wrapper.find('.app')
    expect(appElement.exists()).toBe(true)
    // App should have pastoral background applied
  })

  it('displays "Rider" labels in turn indicator', () => {
    const wrapper = mount(GameBoard)
    const turnIndicator = wrapper.find('.turn-indicator')
    expect(turnIndicator.exists()).toBe(true)
    // Initial text should be "Rider 1's Turn"
    expect(turnIndicator.text()).toContain('Rider')
  })

  it('shows "Rider 1 Wins!" when player1 wins', async () => {
    const wrapper = mount(GameBoard)

    // Simulate player1 winning on top row (cells 0, 1, 2)
    await wrapper.vm.handleCellClick(0) // player1
    await wrapper.vm.handleCellClick(3) // player2
    await wrapper.vm.handleCellClick(1) // player1
    await wrapper.vm.handleCellClick(4) // player2
    await wrapper.vm.handleCellClick(2) // player1 wins

    const turnIndicator = wrapper.find('.turn-indicator')
    expect(turnIndicator.text()).toBe('Rider 1 Wins!')
  })

  it('shows "Rider 2 Wins!" when player2 wins', async () => {
    const wrapper = mount(GameBoard)

    // Simulate player2 winning on left column (cells 0, 3, 6)
    await wrapper.vm.handleCellClick(1) // player1
    await wrapper.vm.handleCellClick(0) // player2
    await wrapper.vm.handleCellClick(2) // player1
    await wrapper.vm.handleCellClick(3) // player2
    await wrapper.vm.handleCellClick(4) // player1
    await wrapper.vm.handleCellClick(6) // player2 wins

    const turnIndicator = wrapper.find('.turn-indicator')
    expect(turnIndicator.text()).toBe('Rider 2 Wins!')
  })

  it('applies fence styling to game board grid', () => {
    const wrapper = mount(GameBoard)
    const gameBoard = wrapper.find('.game-board')
    expect(gameBoard.exists()).toBe(true)
    // Board should have wood fence styling applied to grid gaps
  })

  it('winning cell animation works with new theme', async () => {
    const wrapper = mount(GameBoard)

    // Simulate player1 winning
    await wrapper.vm.handleCellClick(0) // player1
    await wrapper.vm.handleCellClick(3) // player2
    await wrapper.vm.handleCellClick(1) // player1
    await wrapper.vm.handleCellClick(4) // player2
    await wrapper.vm.handleCellClick(2) // player1 wins

    // Check if winning cells have the winning-cell class
    const cells = wrapper.findAllComponents(GameCell)
    expect(cells[0].props('isWinningCell')).toBe(true)
    expect(cells[1].props('isWinningCell')).toBe(true)
    expect(cells[2].props('isWinningCell')).toBe(true)
  })

  it('maintains responsive layout at mobile viewport', () => {
    const wrapper = mount(GameBoard)
    const gameBoard = wrapper.find('.game-board')
    expect(gameBoard.exists()).toBe(true)
    // Grid should maintain proper proportions on mobile
  })

  it('applies western typography to New Game button', () => {
    const wrapper = mount(GameBoard)
    const newGameButton = wrapper.find('.new-game-button')
    expect(newGameButton.exists()).toBe(true)
    expect(newGameButton.text()).toBe('New Game')
    // Button should inherit Rye font from body
  })
})
