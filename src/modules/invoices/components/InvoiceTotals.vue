<template>
  <div class="d-flex flex-column align-end">
    <div class="d-flex justify-space-between" style="width: 250px">
      <span>Subtotaal</span>
      <span>{{ formatCurrency(invoice.subtotal) }}</span>
    </div>
    <div class="d-flex justify-space-between" style="width: 250px">
      <span>BTW</span>
      <span>{{ formatCurrency(invoice.vatAmount) }}</span>
    </div>
    <v-divider class="my-2" style="width: 250px" />
    <div class="d-flex justify-space-between font-weight-bold" style="width: 250px">
      <span>Totaal</span>
      <span>{{ formatCurrency(invoice.totalAmount) }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { Invoice } from '@/types/invoice'
import { formatCurrency } from '@/utils/formatters'

export default defineComponent({
  name: 'InvoiceTotals',
  props: {
    invoice: { type: Object as PropType<Invoice>, required: true },
  },
  setup() {
    return { formatCurrency }
  },
})
</script>
