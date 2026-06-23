<template>
  <v-app>
    <TheNavbar v-if="!isFullscreenRoute" />
    <v-main>
      <!-- TODO: Transition animations — the <transition> wrapper is here but
           the CSS classes are empty so there's no visible fade on navigation.
           Fix: Add .page-enter-active, .page-leave-active transition styles
           and .page-enter, .page-leave-to opacity/transform rules -->
      <transition name="page" mode="out-in">
        <router-view :key="$route.path" />
      </transition>
    </v-main>
    <TheFooter v-if="!isFullscreenRoute" />
    <GlobalSnackbar />
    <ModalContainer />
  </v-app>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useRoute } from '@/composables/useRoute'
import TheNavbar from '@/layouts/TheNavbar.vue'
import TheFooter from '@/layouts/TheFooter.vue'
import GlobalSnackbar from '@/components/GlobalSnackbar.vue'
import ModalContainer from '@/modals/ModalContainer.vue'

export default defineComponent({
  name: 'App',
  components: {
    TheNavbar,
    TheFooter,
    GlobalSnackbar,
    ModalContainer,
  },
  setup() {
    const { route } = useRoute()

    const isFullscreenRoute = computed(() => {
      return route.value?.meta?.fullscreen === true
    })

    return { isFullscreenRoute }
  },
})
</script>
