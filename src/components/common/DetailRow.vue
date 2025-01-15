<template>
  <div class="d-flex justify-space-between py-1">
    <span class="text-body-2 grey--text">{{ label }}</span>
    <span class="text-body-2">{{ value }}</span>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'DetailRow',
  props: {
    label: { type: String, required: true },
    value: { type: String, required: true },
  },
})
</script>
