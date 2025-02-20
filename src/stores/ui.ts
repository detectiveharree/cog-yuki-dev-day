import { defineStore } from 'pinia'
import { ref } from 'vue'

type SnackbarType = 'success' | 'error' | 'warning' | 'info'

interface SnackbarState {
  visible: boolean
  message: string
  type: SnackbarType
}

export const useUiStore = defineStore('ui', () => {
  const sidebarCollapsed = ref(false)
  const snackbar = ref<SnackbarState>({
    visible: false,
    message: '',
    type: 'info',
  })

  function toggleSidebar(): void {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function showSnackbar(message: string, type: SnackbarType = 'info'): void {
    snackbar.value = { visible: true, message, type }
  }

  function hideSnackbar(): void {
    snackbar.value = { ...snackbar.value, visible: false }
  }

  return {
    sidebarCollapsed,
    snackbar,
    toggleSidebar,
    showSnackbar,
    hideSnackbar,
  }
})
