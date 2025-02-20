import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { authService } from '@/services/auth.service'
import type { User } from '@/types/user'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(localStorage.getItem('yuki_token'))

  const isAuthenticated = computed(() => !!token.value)
  const currentDomain = computed(() => user.value?.activeDomain ?? null)

  async function login(email: string, password: string): Promise<void> {
    const response = await authService.login(email, password)
    token.value = response.token
    user.value = response.user
    localStorage.setItem('yuki_token', response.token)
  }

  async function logout(): Promise<void> {
    await authService.logout()
    token.value = null
    user.value = null
    localStorage.removeItem('yuki_token')
  }

  async function fetchCurrentUser(): Promise<void> {
    if (!token.value) return
    user.value = await authService.getCurrentUser()
  }

  function switchDomain(domainId: string): void {
    if (!user.value) return
    user.value = { ...user.value, activeDomain: domainId }
  }

  return {
    user,
    token,
    isAuthenticated,
    currentDomain,
    login,
    logout,
    fetchCurrentUser,
    switchDomain,
  }
})
