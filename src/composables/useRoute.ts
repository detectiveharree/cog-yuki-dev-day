import { computed } from 'vue'
import { getCurrentInstance } from 'vue'
import type { Route } from 'vue-router'
import type VueRouter from 'vue-router'

export function useRoute() {
  const instance = getCurrentInstance()
  const router = instance?.proxy.$router as VueRouter
  const route = computed<Route>(() => instance?.proxy.$route as Route)
  return { router, route }
}
