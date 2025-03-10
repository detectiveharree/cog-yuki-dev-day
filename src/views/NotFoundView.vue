<template>
  <v-container class="text-center py-16">
    <v-icon size="120" color="grey lighten-1">mdi-alert-circle-outline</v-icon>
    <h1 class="text-h3 mt-6">404</h1>
    <p class="text-h6 grey--text mt-2">{{ $t('errors.pageNotFound') }}</p>
    <v-btn color="primary" to="/" class="mt-6">
      {{ $t('common.backToHome') }}
    </v-btn>
  </v-container>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({ name: 'NotFoundView' })
</script>
