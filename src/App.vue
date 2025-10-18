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

// Global reset
*
  box-sizing border-box
  margin 0
  padding 0

body
  font-family system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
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

h1
  color $white
  font-size 2.5rem
  margin-bottom 2rem
  text-align center

  @media (max-width: $mobile-max)
    font-size 2rem
    margin-bottom 1.5rem
</style>
