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
      @cellClick="handleCellClick"
    )
</template>

<script setup>
import { ref, computed } from 'vue'
import GameCell from './GameCell.vue'

const board = ref(Array(9).fill(null))
const currentPlayer = ref('player1')

const currentPlayerDisplay = computed(() => {
  return currentPlayer.value === 'player1' ? "Player 1's Turn" : "Player 2's Turn"
})

const handleCellClick = (index) => {
  // Validate move - only allow if cell is empty
  if (isCellOccupied(index)) {
    return
  }

  // Update board state
  board.value[index] = currentPlayer.value

  // Switch turn
  currentPlayer.value = currentPlayer.value === 'player1' ? 'player2' : 'player1'
}

const getCellValue = (index) => {
  return board.value[index]
}

const isCellOccupied = (index) => {
  return board.value[index] !== null
}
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
</style>
