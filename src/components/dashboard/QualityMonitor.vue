<template>
  <div class="text-center">
    <div class="quality-score mb-4">
      <span class="quality-score__value">9,3</span>
      <span class="quality-score__label">/ 10</span>
    </div>
    <v-progress-linear :value="93" color="success" height="8" rounded class="mb-4" />
    <v-row dense>
      <v-col v-for="metric in metrics" :key="metric.label" cols="6">
        <p class="text-caption grey--text mb-0">{{ metric.label }}</p>
        <p class="text-body-2 font-weight-medium mb-2">{{ metric.value }}</p>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'QualityMonitor',
  setup() {
    const metrics = [
      { label: 'Volledigheid', value: '98%' },
      { label: 'Tijdigheid', value: '94%' },
      { label: 'Afstemming', value: '91%' },
      { label: 'BTW-controle', value: '96%' },
    ]
    return { metrics }
  },
})
</script>

<style scoped lang="scss">
.quality-score {
  &__value {
    font-size: 3rem;
    font-weight: 800;
    color: #43A047;
  }

  &__label {
    font-size: 1.25rem;
    color: #9e9e9e;
  }
}
</style>
