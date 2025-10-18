<template lang="pug">
button.game-cell(
  :class="{ occupied: isOccupied }"
  :aria-label="ariaLabel"
  @click="handleClick"
  type="button"
)
  span.marker(
    v-if="isOccupied"
    :style="{ color: markerColor }"
  ) {{ markerChar }}
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  value: {
    type: String,
    default: null
  },
  index: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['cellClick'])

const isOccupied = computed(() => {
  return props.value !== null
})

const markerChar = computed(() => {
  return isOccupied.value ? 'H' : ''
})

const markerColor = computed(() => {
  if (props.value === 'player1') {
    return '#FFFFFF'
  } else if (props.value === 'player2') {
    return '#000000'
  }
  return ''
})

const ariaLabel = computed(() => {
  const cellNumber = props.index + 1
  if (isOccupied.value) {
    const playerNumber = props.value === 'player1' ? '1' : '2'
    return `Cell ${cellNumber}, Player ${playerNumber}`
  }
  return `Cell ${cellNumber}`
})

const handleClick = () => {
  emit('cellClick', props.index)
}
</script>

<style lang="stylus" scoped>
@import '../assets/styles/variables.styl'

.game-cell
  // Remove default button styling
  border none
  padding 0
  margin 0
  background none

  // Cell dimensions and shape
  width 100%
  aspect-ratio 1 / 1

  // Default background
  background-color $dirt-brown

  // Sharp corners
  border-radius 0

  // Display and alignment
  display flex
  align-items center
  justify-content center

  // Cursor states
  cursor default

  // Focus indicator for keyboard navigation
  &:focus-visible
    outline 3px solid $white
    outline-offset -3px

  // Hover state for empty cells only
  &:not(.occupied)
    cursor pointer

    &:hover
      background-color $grass-green

  // Occupied cell background
  &.occupied
    background-color $grass-green

.marker
  // Marker size (60% of cell)
  font-size 60%
  font-weight bold
  font-family system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
  line-height 1
  user-select none

  // Scale relative to cell size
  @media (min-width: $desktop-min)
    font-size 60%
</style>
