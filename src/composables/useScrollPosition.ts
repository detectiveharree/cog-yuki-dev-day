import { ref, onMounted, onBeforeUnmount } from 'vue'

// TODO: Scroll-aware navbar — this composable tracks scroll position
// but the navbar doesn't use it to apply blur/shadow styles.
// Fix: Use scrollY in TheNavbar to conditionally apply backdrop-filter
// and box-shadow when scrolled past a threshold (e.g. 50px).

export function useScrollPosition() {
  const scrollY = ref(0)
  const isScrolled = ref(false)

  function handleScroll(): void {
    scrollY.value = window.scrollY
    isScrolled.value = scrollY.value > 50
  }

  onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
  })

  return { scrollY, isScrolled }
}
