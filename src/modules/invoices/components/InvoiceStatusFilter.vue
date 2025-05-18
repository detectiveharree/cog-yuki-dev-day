<template>
  <v-btn-toggle :value="value" @change="$emit('input', $event)" dense>
    <v-btn :value="undefined">Alle</v-btn>
    <v-btn value="draft">Concept</v-btn>
    <v-btn value="open">Open</v-btn>
    <v-btn value="overdue">Verlopen</v-btn>
    <v-btn value="paid">Betaald</v-btn>
  </v-btn-toggle>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { InvoiceStatus } from '@/types/invoice'

export default defineComponent({
  name: 'InvoiceStatusFilter',
  props: {
    value: { type: String as PropType<InvoiceStatus | undefined>, default: undefined },
  },
})
</script>
