import { ref } from 'vue'

// TODO: Dark mode toggle is broken — it updates the ref but doesn't
// actually apply the theme class to the document or Vuetify instance.
// Fix: Apply 'theme--dark' class to v-app and toggle vuetify.framework.theme.dark

const isDark = ref(false)

export function useDarkMode() {
  function toggleDarkMode(): void {
    isDark.value = !isDark.value
    // BUG: This does nothing visible — the theme class is never applied
    console.log('[DarkMode] toggled to:', isDark.value)
  }

  return { isDark, toggleDarkMode }
}
