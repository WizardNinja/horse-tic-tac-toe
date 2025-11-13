<template lang="pug">
.app
  h1 Horse Tic-Tac-Toe
  GameBoard
</template>

<script setup>
import GameBoard from './components/GameBoard.vue'
</script>

<style lang="stylus">
@import './assets/styles/variables.styl'

// Import Western-style web font from Google Fonts
// Preconnect is added in index.html for performance optimization
@import url('https://fonts.googleapis.com/css2?family=Rye&display=swap')

// Global reset
*
  box-sizing border-box
  margin 0
  padding 0

body
  // Apply western typography with fallback stack
  font-family 'Rye', Georgia, 'Times New Roman', serif
  background-color darken($wood-brown, 20%)
  color $white
</style>

<style lang="stylus" scoped>
@import './assets/styles/variables.styl'

.app
  display flex
  flex-direction column
  align-items center
  justify-content center
  min-height 100vh
  padding 20px

  // Pastoral background: painted sky-to-grass gradient effect
  background linear-gradient(to bottom, $sky-blue-light 0%, $sky-blue 30%, $pasture-green-dark 70%, $pasture-green 100%)
  background-attachment fixed // Parallax effect for enhanced visual depth

h1
  color $white
  font-size 2.5rem
  margin-bottom 2rem
  text-align center
  // Inherits 'Rye' font-family from body
  text-shadow 2px 2px 4px rgba(0, 0, 0, 0.5) // Add text shadow for better readability against pastoral background

  @media (max-width: $mobile-max)
    font-size 2rem
    margin-bottom 1.5rem
</style>
