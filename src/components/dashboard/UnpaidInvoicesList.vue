<template>
  <div>
    <v-simple-table dense>
      <thead>
        <tr>
          <th>Relatie</th>
          <th class="text-right">Bedrag</th>
          <th>Vervaldatum</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="inv in store.unpaidInvoices.slice(0, 5)" :key="inv.id">
          <td>{{ inv.contactName }}</td>
          <td class="text-right">{{ formatCurrency(inv.amountDue) }}</td>
          <td :class="{ 'red--text': inv.status === 'overdue' }">{{ formatDate(inv.dueDate) }}</td>
        </tr>
      </tbody>
    </v-simple-table>
    <div class="text-center mt-3" v-if="store.unpaidInvoices.length > 5">
      <v-btn text small color="primary" to="/boekhouding/facturen?status=open">
        Alle {{ store.unpaidInvoices.length }} bekijken
      </v-btn>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import { useInvoiceStore } from '@/stores/invoices'
import { formatCurrency, formatDate } from '@/utils/formatters'

export default defineComponent({
  name: 'UnpaidInvoicesList',
  setup() {
    const store = useInvoiceStore()
    onMounted(() => store.fetchInvoices({ status: 'open' }))
    return { store, formatCurrency, formatDate }
  },
})
</script>
