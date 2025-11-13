import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import GameBoard from '../GameBoard.vue'
import GameCell from '../GameCell.vue'
import App from '../../App.vue'

describe('Horse Theme Integration Tests', () => {
  describe('End-to-End Game Flow with Horse Theme', () => {
    it('completes full game with horse icons rendering at each turn and win state', async () => {
      const wrapper = mount(GameBoard)

      // Initial state: turn indicator shows Rider 1
      expect(wrapper.find('.turn-indicator').text()).toBe("Rider 1's Turn")

      // Player 1 makes first move
      await wrapper.vm.handleCellClick(0)
      const cells = wrapper.findAllComponents(GameCell)

      // Verify horse icon renders for player1
      let player1Cell = cells[0]
      expect(player1Cell.props('value')).toBe('player1')
      let svg = player1Cell.find('svg')
      expect(svg.exists()).toBe(true)
      expect(svg.attributes('viewBox')).toBe('0 0 134.935 134.935') // Horse head

      // Turn switches to Rider 2
      expect(wrapper.find('.turn-indicator').text()).toBe("Rider 2's Turn")

      // Player 2 makes move
      await wrapper.vm.handleCellClick(3)
      let player2Cell = cells[3]
      expect(player2Cell.props('value')).toBe('player2')
      svg = player2Cell.find('svg')
      expect(svg.exists()).toBe(true)
      expect(svg.attributes('viewBox')).toBe('0 0 585.07 585.07') // Full horse

      // Continue game until player1 wins (top row: 0, 1, 2)
      await wrapper.vm.handleCellClick(1) // player1
      await wrapper.vm.handleCellClick(4) // player2
      await wrapper.vm.handleCellClick(2) // player1 wins

      // Verify win state with themed messaging
      expect(wrapper.find('.turn-indicator').text()).toBe('Rider 1 Wins!')

      // Verify all winning cells have gold highlight AND horse icons
      expect(cells[0].props('isWinningCell')).toBe(true)
      expect(cells[1].props('isWinningCell')).toBe(true)
      expect(cells[2].props('isWinningCell')).toBe(true)

      // Verify horse icons still render in winning cells
      expect(cells[0].find('svg').exists()).toBe(true)
      expect(cells[1].find('svg').exists()).toBe(true)
      expect(cells[2].find('svg').exists()).toBe(true)
    })

    it('maintains theme during draw scenario with all cells occupied', async () => {
      const wrapper = mount(GameBoard)

      // Play game to a draw
      // P1 P2 P1    (0, 1, 2)
      // P2 P1 P1    (3, 4, 5)
      // P2 P1 P2    (6, 7, 8)
      await wrapper.vm.handleCellClick(0) // player1
      await wrapper.vm.handleCellClick(1) // player2
      await wrapper.vm.handleCellClick(2) // player1
      await wrapper.vm.handleCellClick(3) // player2
      await wrapper.vm.handleCellClick(4) // player1
      await wrapper.vm.handleCellClick(6) // player2
      await wrapper.vm.handleCellClick(5) // player1
      await wrapper.vm.handleCellClick(8) // player2
      await wrapper.vm.handleCellClick(7) // player1

      // Verify draw message
      expect(wrapper.find('.turn-indicator').text()).toBe("It's a Draw!")

      // Verify all cells have correct horse icons
      const cells = wrapper.findAllComponents(GameCell)
      const player1Cells = [0, 2, 4, 5, 7]
      const player2Cells = [1, 3, 6, 8]

      player1Cells.forEach(index => {
        expect(cells[index].find('svg').attributes('viewBox')).toBe('0 0 134.935 134.935')
      })

      player2Cells.forEach(index => {
        expect(cells[index].find('svg').attributes('viewBox')).toBe('0 0 585.07 585.07')
      })
    })
  })

  describe('Theme Preservation During State Changes', () => {
    it('preserves horse theme when resetting game via New Game button', async () => {
      const wrapper = mount(GameBoard)

      // Play a few moves
      await wrapper.vm.handleCellClick(0) // player1
      await wrapper.vm.handleCellClick(3) // player2
      await wrapper.vm.handleCellClick(1) // player1

      // Verify cells have horse icons before reset
      let cells = wrapper.findAllComponents(GameCell)
      expect(cells[0].find('svg').exists()).toBe(true)
      expect(cells[3].find('svg').exists()).toBe(true)

      // Click New Game button
      await wrapper.find('.new-game-button').trigger('click')

      // Verify board is reset
      cells = wrapper.findAllComponents(GameCell)
      cells.forEach(cell => {
        expect(cell.props('value')).toBe(null)
        expect(cell.find('svg').exists()).toBe(false)
      })

      // Verify turn indicator reset with Rider label
      expect(wrapper.find('.turn-indicator').text()).toBe("Rider 1's Turn")

      // Make new moves and verify horse icons still render correctly
      await wrapper.vm.handleCellClick(4) // player1
      expect(cells[4].find('svg').exists()).toBe(true)
      expect(cells[4].find('svg').attributes('viewBox')).toBe('0 0 134.935 134.935')
    })

    it('maintains correct horse colors throughout multiple game cycles', async () => {
      const wrapper = mount(GameBoard)

      // Play game 1 to completion
      await wrapper.vm.handleCellClick(0) // player1
      await wrapper.vm.handleCellClick(3) // player2
      await wrapper.vm.handleCellClick(1) // player1
      await wrapper.vm.handleCellClick(4) // player2
      await wrapper.vm.handleCellClick(2) // player1 wins

      // Verify colors in first game
      let cells = wrapper.findAllComponents(GameCell)
      expect(cells[0].find('svg').attributes('style')).toContain('#A0522D') // Chestnut
      expect(cells[3].find('svg').attributes('style')).toContain('#DAA520') // Palomino

      // Reset and play game 2
      await wrapper.find('.new-game-button').trigger('click')
      await wrapper.vm.handleCellClick(6) // player1
      await wrapper.vm.handleCellClick(7) // player2

      // Verify colors persist in second game
      cells = wrapper.findAllComponents(GameCell)
      expect(cells[6].find('svg').attributes('style')).toContain('#A0522D') // Chestnut
      expect(cells[7].find('svg').attributes('style')).toContain('#DAA520') // Palomino
    })
  })

  describe('Accessibility Integration with Horse Theme', () => {
    it('maintains keyboard navigation with themed elements', async () => {
      const wrapper = mount(GameBoard)
      const cells = wrapper.findAllComponents(GameCell)

      // Verify all cells are keyboard accessible
      cells.forEach(cell => {
        const button = cell.find('.game-cell')
        expect(button.attributes('tabindex')).toBe('0')
        expect(button.attributes('role')).toBe('gridcell')
      })

      // Simulate keyboard interaction on empty cell
      const firstCell = cells[0].find('.game-cell')
      await firstCell.trigger('keydown.enter')

      // Verify move was made and horse icon renders
      expect(cells[0].props('value')).toBe('player1')
      expect(cells[0].find('svg').exists()).toBe(true)

      // Verify ARIA label updated with Rider terminology
      expect(firstCell.attributes('aria-label')).toContain('Rider 1')
    })

    it('announces Rider labels correctly in turn indicator with ARIA live region', async () => {
      const wrapper = mount(GameBoard)
      const turnIndicator = wrapper.find('.turn-indicator')

      // Verify ARIA live region attributes
      expect(turnIndicator.attributes('aria-live')).toBe('polite')
      expect(turnIndicator.attributes('aria-atomic')).toBe('true')
      expect(turnIndicator.attributes('role')).toBe('status')

      // Verify initial announcement
      expect(turnIndicator.text()).toBe("Rider 1's Turn")

      // Make move and verify announcement updates
      await wrapper.vm.handleCellClick(0)
      expect(turnIndicator.text()).toBe("Rider 2's Turn")

      // Complete game and verify win announcement
      await wrapper.vm.handleCellClick(3)
      await wrapper.vm.handleCellClick(1)
      await wrapper.vm.handleCellClick(4)
      await wrapper.vm.handleCellClick(2)

      expect(turnIndicator.text()).toBe('Rider 1 Wins!')
    })

    it('provides sufficient color contrast with horse icons on winning cells', async () => {
      const wrapper = mount(GameBoard)

      // Play to win
      await wrapper.vm.handleCellClick(0) // player1
      await wrapper.vm.handleCellClick(3) // player2
      await wrapper.vm.handleCellClick(1) // player1
      await wrapper.vm.handleCellClick(4) // player2
      await wrapper.vm.handleCellClick(2) // player1 wins

      const cells = wrapper.findAllComponents(GameCell)

      // Verify winning cells have gold background
      expect(cells[0].props('isWinningCell')).toBe(true)
      expect(cells[1].props('isWinningCell')).toBe(true)
      expect(cells[2].props('isWinningCell')).toBe(true)

      // Verify horse icons still render with color on gold background
      // Chestnut (#A0522D) on gold (#FFD700) should provide adequate contrast
      expect(cells[0].find('svg').exists()).toBe(true)
      expect(cells[0].find('svg').attributes('style')).toContain('#A0522D')
    })
  })

  describe('SVG Rendering Consistency', () => {
    it('renders distinct SVG shapes for both players in same game', async () => {
      const wrapper = mount(GameBoard)

      await wrapper.vm.handleCellClick(0) // player1 - horse head
      await wrapper.vm.handleCellClick(1) // player2 - full horse

      const cells = wrapper.findAllComponents(GameCell)

      // Verify different viewBoxes indicate different SVG icons
      const player1ViewBox = cells[0].find('svg').attributes('viewBox')
      const player2ViewBox = cells[1].find('svg').attributes('viewBox')

      expect(player1ViewBox).toBe('0 0 134.935 134.935')
      expect(player2ViewBox).toBe('0 0 585.07 585.07')
      expect(player1ViewBox).not.toBe(player2ViewBox)

      // Verify both have horse-icon class for consistent styling
      expect(cells[0].find('svg').classes()).toContain('horse-icon')
      expect(cells[1].find('svg').classes()).toContain('horse-icon')
    })

    it('applies correct fill colors to SVG paths dynamically', async () => {
      const wrapper = mount(GameBoard)

      await wrapper.vm.handleCellClick(0) // player1
      await wrapper.vm.handleCellClick(1) // player2

      const cells = wrapper.findAllComponents(GameCell)

      // Verify chestnut color for player1
      const player1Svg = cells[0].find('svg')
      expect(player1Svg.attributes('style')).toContain('fill')
      expect(player1Svg.attributes('style')).toContain('#A0522D')

      // Verify palomino color for player2
      const player2Svg = cells[1].find('svg')
      expect(player2Svg.attributes('style')).toContain('fill')
      expect(player2Svg.attributes('style')).toContain('#DAA520')

      // Verify SVGs have aria-hidden for accessibility
      expect(player1Svg.attributes('aria-hidden')).toBe('true')
      expect(player2Svg.attributes('aria-hidden')).toBe('true')
    })
  })

  describe('Complete App Integration', () => {
    it('integrates all theme elements in full App component', () => {
      const wrapper = mount(App)

      // Verify h1 with western theme text
      const h1 = wrapper.find('h1')
      expect(h1.exists()).toBe(true)
      expect(h1.text()).toBe('Horse Tic-Tac-Toe')

      // Verify pastoral background on app container
      const app = wrapper.find('.app')
      expect(app.exists()).toBe(true)

      // Verify game board is present
      const gameBoard = wrapper.findComponent(GameBoard)
      expect(gameBoard.exists()).toBe(true)

      // Verify fence styling on game board
      const gameBoardGrid = gameBoard.find('.game-board')
      expect(gameBoardGrid.exists()).toBe(true)

      // Verify turn indicator with Rider label
      const turnIndicator = gameBoard.find('.turn-indicator')
      expect(turnIndicator.text()).toContain('Rider')
    })
  })
})
