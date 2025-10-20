<template lang="pug">
.game-board-container
  .turn-indicator(
    aria-live="polite"
    aria-atomic="true"
    role="status"
  )
    | {{ currentPlayerDisplay }}

  .game-board(
    role="grid"
    aria-label="Tic-tac-toe game board"
  )
    GameCell(
      v-for="(cell, index) in board"
      :key="index"
      :value="cell"
      :index="index"
      :isWinningCell="winningCombination?.includes(index) || false"
      @cellClick="handleCellClick"
    )

  button.new-game-button(
    type="button"
    @click="resetGame"
  ) New Game
</template>

<script setup>
import { ref, computed } from 'vue'
import GameCell from './GameCell.vue'

// Winning combinations constant - all 8 possible ways to win
const WINNING_COMBINATIONS = [
  [0, 1, 2], // Top row
  [3, 4, 5], // Middle row
  [6, 7, 8], // Bottom row
  [0, 3, 6], // Left column
  [1, 4, 7], // Center column
  [2, 5, 8], // Right column
  [0, 4, 8], // Diagonal top-left to bottom-right
  [2, 4, 6]  // Diagonal top-right to bottom-left
]

// Game state refs
const board = ref(Array(9).fill(null))
const currentPlayer = ref('player1')
const gameState = ref('playing') // Values: 'playing', 'player1_wins', 'player2_wins', 'draw'
const winningCombination = ref(null) // Array of winning indices or null

// Computed property for turn/game outcome display
const currentPlayerDisplay = computed(() => {
  if (gameState.value === 'player1_wins') {
    return 'Player 1 Wins!'
  } else if (gameState.value === 'player2_wins') {
    return 'Player 2 Wins!'
  } else if (gameState.value === 'draw') {
    return "It's a Draw!"
  }
  return currentPlayer.value === 'player1' ? "Player 1's Turn" : "Player 2's Turn"
})

// Check if there is a winner
const checkWinner = () => {
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination
    if (board.value[a] &&
        board.value[a] === board.value[b] &&
        board.value[a] === board.value[c]) {
      return { winner: board.value[a], combination }
    }
  }
  return null
}

// Check if board is full (for draw detection)
const isBoardFull = () => {
  return board.value.every(cell => cell !== null)
}

// Reset game to initial state
const resetGame = () => {
  board.value = Array(9).fill(null)
  currentPlayer.value = 'player1'
  gameState.value = 'playing'
  winningCombination.value = null
}

// Handle cell click with win/draw detection
const handleCellClick = (index) => {
  // Validate move - only allow if game is playing and cell is empty
  if (gameState.value !== 'playing' || isCellOccupied(index)) {
    return
  }

  // Update board state
  board.value[index] = currentPlayer.value

  // Check for win
  const result = checkWinner()
  if (result) {
    gameState.value = result.winner === 'player1' ? 'player1_wins' : 'player2_wins'
    winningCombination.value = result.combination
    return
  }

  // Check for draw
  if (isBoardFull()) {
    gameState.value = 'draw'
    return
  }

  // Switch turn if game continues
  currentPlayer.value = currentPlayer.value === 'player1' ? 'player2' : 'player1'
}

const getCellValue = (index) => {
  return board.value[index]
}

const isCellOccupied = (index) => {
  return board.value[index] !== null
}

// Expose WINNING_COMBINATIONS for testing
defineExpose({
  resetGame,
  WINNING_COMBINATIONS
})
</script>

<style lang="stylus" scoped>
@import '../assets/styles/variables.styl'

.game-board-container
  width 100%
  max-width 600px
  margin 0 auto
  padding 0 5%

  @media (max-width: $mobile-max)
    max-width 100%
    padding 0 3%

.turn-indicator
  text-align center
  font-size 1.5rem
  margin-bottom 30px
  color $white
  font-weight bold
  min-height 2rem // Prevent layout shift

  @media (max-width: $mobile-max)
    font-size 1.25rem
    margin-bottom 20px
    min-height 1.75rem

.game-board
  display grid
  grid-template-columns repeat(3, 1fr)
  grid-template-rows repeat(3, 1fr)
  gap 5%
  background-color $wood-brown
  padding 5%
  aspect-ratio 1 / 1
  width 100%
  max-width 600px
  margin 0 auto

  // Ensure minimum touch target sizes on mobile
  @media (max-width: $mobile-max)
    min-height 300px
    gap 4%
    padding 4%

  // Optimize for tablet
  @media (min-width: 769px) and (max-width: 1024px)
    max-width 500px

  // Optimize for large desktop
  @media (min-width: 1920px)
    max-width 600px

.new-game-button
  // Reset default button styles
  border none
  padding 0
  margin 30px auto 0
  background none
  font-family inherit

  // Button styling
  display block
  width 100%
  max-width 300px
  min-height 44px // Minimum touch target for mobile accessibility
  padding 12px 24px

  // Colors using existing variables
  background-color $grass-green
  color $white

  // Typography
  font-size 1.125rem
  font-weight bold
  text-align center

  // Shape
  border-radius 0 // Sharp corners to match cell style

  // Cursor
  cursor pointer

  // Smooth transitions
  transition background-color 0.2s ease, outline 0.2s ease

  // Hover state
  &:hover
    background-color darken($grass-green, 10%)

  // Focus state for keyboard navigation
  &:focus
    outline none

  &:focus-visible
    outline 3px solid #FFD700 // Gold color for high contrast, matching cell focus
    outline-offset 2px

  // Active state (when clicked)
  &:active
    background-color darken($grass-green, 15%)

  // Responsive sizing
  @media (max-width: $mobile-max)
    font-size 1rem
    margin-top 20px
    max-width 100%
    padding 10px 20px

  @media (min-width: $desktop-min)
    font-size 1.125rem
    margin-top 40px

  // Ensure accessibility on small screens
  @media (max-width: 375px)
    min-height 48px // Slightly larger touch target on very small screens
</style>
