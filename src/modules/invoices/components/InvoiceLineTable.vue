<template>
  <v-simple-table>
    <thead>
      <tr>
        <th>Omschrijving</th>
        <th class="text-right">Aantal</th>
        <th class="text-right">Prijs</th>
        <th class="text-right">BTW</th>
        <th class="text-right">Bedrag</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="line in lines" :key="line.id">
        <td>{{ line.description }}</td>
        <td class="text-right">{{ line.quantity }}</td>
        <td class="text-right">{{ formatCurrency(line.unitPrice) }}</td>
        <td class="text-right">{{ line.vatRate }}%</td>
        <td class="text-right">{{ formatCurrency(line.amount) }}</td>
      </tr>
    </tbody>
  </v-simple-table>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { PropType } from 'vue'
import type { InvoiceLine } from '@/types/invoice'
import { formatCurrency } from '@/utils/formatters'

export default defineComponent({
  name: 'InvoiceLineTable',
  props: {
    lines: { type: Array as PropType<InvoiceLine[]>, required: true },
  },
  setup() {
    return { formatCurrency }
  },
})
</script>
