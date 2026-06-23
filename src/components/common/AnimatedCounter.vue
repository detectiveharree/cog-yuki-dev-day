<template>
  <span ref="counterRef" class="animated-counter">{{ displayValue }}</span>
</template>

<script lang="ts">
import { defineComponent, ref, onMounted } from 'vue'

// TODO: Animated counters — numbers should count up from 0 to their target
// value when scrolled into view. Currently shows the final value immediately.
// Fix: Use IntersectionObserver to detect visibility, then use requestAnimationFrame
// to animate from 0 to target over ~2 seconds with an easing function.

export default defineComponent({
  name: 'AnimatedCounter',
  props: {
    target: { type: Number, required: true },
    suffix: { type: String, default: '' },
    prefix: { type: String, default: '' },
    duration: { type: Number, default: 2000 },
  },
  setup(props) {
    const counterRef = ref<HTMLElement | null>(null)
    const displayValue = ref(`${props.prefix}${props.target.toLocaleString('nl-NL')}${props.suffix}`)

    onMounted(() => {
      // BUG: Counter shows final value immediately — no animation
      // The IntersectionObserver is missing and there's no counting logic
      displayValue.value = `${props.prefix}${props.target.toLocaleString('nl-NL')}${props.suffix}`
    })

    return { counterRef, displayValue }
  },
})
</script>

<style scoped>
.animated-counter {
  font-variant-numeric: tabular-nums;
}
</style>
