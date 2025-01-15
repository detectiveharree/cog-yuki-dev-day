<template>
  <v-card flat class="pa-4">
    <div class="d-flex align-center justify-space-between">
      <div>
        <p class="text-caption grey--text mb-1">{{ label }}</p>
        <p class="text-h5 font-weight-bold mb-0">{{ value }}</p>
        <p v-if="trend !== 0" class="text-caption mb-0" :class="trend > 0 ? 'success--text' : 'error--text'">
          <v-icon x-small :color="trend > 0 ? 'success' : 'error'">
            {{ trend > 0 ? 'mdi-trending-up' : 'mdi-trending-down' }}
          </v-icon>
          {{ Math.abs(trend) }}%
        </p>
      </div>
      <v-icon size="36" color="primary lighten-3">{{ icon }}</v-icon>
    </div>
  </v-card>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'StatCard',
  props: {
    label: { type: String, required: true },
    value: { type: String, required: true },
    icon: { type: String, required: true },
    trend: { type: Number, default: 0 },
  },
})
</script>
