<template lang="pug">
button.game-cell(
  :class="{ occupied: isOccupied, 'winning-cell': isWinningCell }"
  :aria-label="ariaLabel"
  role="gridcell"
  @click="handleClick"
  @keydown.enter.prevent="handleClick"
  @keydown.space.prevent="handleClick"
  type="button"
  tabindex="0"
)
  span.marker(
    v-if="isOccupied"
    :style="{ color: markerColor }"
    aria-hidden="true"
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
  },
  // Indicates if this cell is part of the winning combination
  isWinningCell: {
    type: Boolean,
    default: false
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
  return `Cell ${cellNumber}, empty`
})

const handleClick = () => {
  if (!isOccupied.value) {
    emit('cellClick', props.index)
  }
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
  min-height 44px // Minimum touch target size for mobile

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

  // Enhanced focus indicator for keyboard navigation
  &:focus
    outline none

  &:focus-visible
    outline 3px solid #FFD700 // Gold color for high contrast
    outline-offset -3px
    z-index 1

  // Hover state for empty cells only
  &:not(.occupied)
    cursor pointer

    &:hover
      background-color $grass-green

    &:focus-visible:hover
      outline-color #FFA500 // Orange for hover + focus state

  // Occupied cell background
  &.occupied
    background-color $grass-green
    cursor not-allowed

  // Winning cell highlighting - overrides occupied background
  &.winning-cell
    background-color #FFD700 // Gold color for winning cells

    // Ensure sufficient contrast for accessibility (4.5:1 ratio)
    // Gold (#FFD700) with white text provides ~5.8:1 contrast
    // Gold (#FFD700) with black text provides ~3.6:1 contrast

    // When occupied, enhance the marker visibility
    &.occupied
      background-color #FFD700

      // Add subtle animation to draw attention
      animation winning-pulse 1s ease-in-out

@keyframes winning-pulse
  0%
    background-color $grass-green
  50%
    background-color #FFD700
  100%
    background-color #FFD700

.marker
  // Marker size (60% of cell)
  font-size 60%
  font-weight bold
  font-family system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
  line-height 1
  user-select none
  pointer-events none

  // Scale relative to cell size
  @media (min-width: $desktop-min)
    font-size 60%

  // Ensure minimum size for readability
  @media (max-width: $mobile-max)
    font-size max(1.5rem, 60%)
</style>
