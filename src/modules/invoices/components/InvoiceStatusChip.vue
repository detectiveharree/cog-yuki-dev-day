<template>
  <v-chip small :color="color" :text-color="textColor">
    {{ $t(`invoices.status.${status}`) }}
  </v-chip>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import type { PropType } from 'vue'
import type { InvoiceStatus } from '@/types/invoice'

const STATUS_COLORS: Record<InvoiceStatus, string> = {
  draft: 'grey lighten-2',
  open: 'blue lighten-4',
  paid: 'green lighten-4',
  overdue: 'red lighten-4',
  cancelled: 'grey lighten-3',
}

export default defineComponent({
  name: 'InvoiceStatusChip',
  props: {
    status: { type: String as PropType<InvoiceStatus>, required: true },
  },
  setup(props) {
    const color = computed(() => STATUS_COLORS[props.status])
    const textColor = computed(() => (props.status === 'overdue' ? 'red darken-2' : ''))
    return { color, textColor }
  },
})
</script>
