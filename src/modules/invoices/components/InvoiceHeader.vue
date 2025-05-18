<template>
  <div class="d-flex justify-space-between">
    <div>
      <p class="text-subtitle-2 grey--text mb-1">Aan</p>
      <p class="text-body-1 font-weight-medium">{{ invoice.contactName }}</p>
    </div>
    <div class="text-right">
      <p class="text-subtitle-2 grey--text mb-1">Factuurnummer</p>
      <p class="text-body-1 font-weight-medium">{{ invoice.number }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { Invoice } from '@/types/invoice'

export default defineComponent({
  name: 'InvoiceHeader',
  props: {
    invoice: { type: Object as PropType<Invoice>, required: true },
  },
})
</script>
