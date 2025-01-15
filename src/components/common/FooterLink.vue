<template>
  <div class="mb-1">
    <a v-if="href" :href="href" target="_blank" class="text-body-2 grey--text text--lighten-1 text-decoration-none footer-link">
      <slot />
    </a>
    <router-link v-else :to="to" class="text-body-2 grey--text text--lighten-1 text-decoration-none footer-link">
      <slot />
    </router-link>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'FooterLink',
  props: {
    to: { type: String, default: '' },
    href: { type: String, default: '' },
  },
})
</script>

<style scoped>
.footer-link:hover {
  color: white !important;
}
</style>
