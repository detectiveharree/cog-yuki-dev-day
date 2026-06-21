<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-4">
      <h2 class="text-h5">{{ $t('invoices.recurring.title') }}</h2>
      <v-btn color="primary" @click="openCreateModal">
        <v-icon left>mdi-plus</v-icon>
        {{ $t('invoices.recurring.create') }}
      </v-btn>
    </div>

    <v-card>
      <v-data-table
        :headers="headers"
        :items="store.recurringInvoices"
        :loading="store.loading"
      >
        <template #[`item.frequency`]="{ item }">
          {{ $t(`invoices.recurring.frequency.${item.frequency}`) }}
        </template>
        <template #[`item.totalAmount`]="{ item }">
          {{ formatCurrency(item.totalAmount) }}
        </template>
        <template #[`item.active`]="{ item }">
          <v-chip small :color="item.active ? 'success' : 'grey'">
            {{ item.active ? $t('common.active') : $t('common.inactive') }}
          </v-chip>
        </template>
        <template #[`item.actions`]="{ item }">
          <v-btn icon small @click.stop="toggleActive(item)">
            <v-icon small>{{ item.active ? 'mdi-pause' : 'mdi-play' }}</v-icon>
          </v-btn>
          <v-btn icon small @click.stop="editRecurring(item)">
            <v-icon small>mdi-pencil</v-icon>
          </v-btn>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted } from 'vue'
import { useInvoiceStore } from '@/stores/invoices'
import { useModalStore } from '@/modals/useModalStore'
import { formatCurrency } from '@/utils/formatters'
import type { RecurringInvoice } from '@/types/invoice'

export default defineComponent({
  name: 'RecurringInvoiceListView',
  setup() {
    const store = useInvoiceStore()
    const { openModal } = useModalStore()

    const headers = [
      { text: 'Relatie', value: 'contactName' },
      { text: 'Frequentie', value: 'frequency' },
      { text: 'Volgende datum', value: 'nextDate' },
      { text: 'Bedrag', value: 'totalAmount', align: 'end' },
      { text: 'Status', value: 'active' },
      { text: 'Laatst gegenereerd', value: 'lastGenerated' },
      { text: '', value: 'actions', sortable: false, align: 'end' },
    ]

    function openCreateModal(): void {
      openModal('recurring-invoice-create')
    }

    function toggleActive(item: RecurringInvoice): void {
      openModal('recurring-invoice-toggle', { invoiceId: item.id, active: !item.active })
    }

    function editRecurring(item: RecurringInvoice): void {
      openModal('recurring-invoice-edit', { invoiceId: item.id })
    }

    onMounted(() => store.fetchRecurringInvoices())

    return { store, headers, openCreateModal, toggleActive, editRecurring, formatCurrency }
  },
})
</script>
