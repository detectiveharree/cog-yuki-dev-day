<template>
  <div>
    <div class="d-flex align-center justify-space-between mb-4">
      <h2 class="text-h5">{{ $t('invoices.title') }}</h2>
      <div>
        <v-btn text @click="downloadTemplate" class="mr-2">
          <v-icon left>mdi-download</v-icon>
          CSV Template
        </v-btn>
        <v-btn text @click="openImportModal" class="mr-2">
          <v-icon left>mdi-upload</v-icon>
          {{ $t('invoices.import') }}
        </v-btn>
        <v-btn color="primary" @click="openCreateModal">
          <v-icon left>mdi-plus</v-icon>
          {{ $t('invoices.create') }}
        </v-btn>
      </div>
    </div>

    <v-card>
      <v-card-title>
        <v-text-field
          v-model="search"
          prepend-icon="mdi-magnify"
          :label="$t('common.search')"
          single-line
          hide-details
          clearable
        />
        <v-spacer />
        <InvoiceStatusFilter v-model="statusFilter" />
      </v-card-title>

      <v-data-table
        :headers="headers"
        :items="invoices"
        :loading="store.loading"
        :server-items-length="store.totalCount"
        :options.sync="tableOptions"
        @click:row="navigateToDetail"
      >
        <template #[`item.status`]="{ item }">
          <InvoiceStatusChip :status="item.status" />
        </template>
        <template #[`item.totalAmount`]="{ item }">
          {{ formatCurrency(item.totalAmount) }}
        </template>
        <template #[`item.dueDate`]="{ item }">
          <span :class="{ 'red--text': isOverdue(item) }">
            {{ formatDate(item.dueDate) }}
          </span>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watch } from 'vue'
import { useInvoiceStore } from '@/stores/invoices'
import { useModalStore } from '@/modals/useModalStore'
import { useRoute } from '@/composables/useRoute'
import { formatCurrency, formatDate } from '@/utils/formatters'
import InvoiceStatusChip from '../components/InvoiceStatusChip.vue'
import InvoiceStatusFilter from '../components/InvoiceStatusFilter.vue'
import { saveAs } from 'file-saver'
import type { Invoice, InvoiceStatus } from '@/types/invoice'

export default defineComponent({
  name: 'InvoiceListView',
  components: { InvoiceStatusChip, InvoiceStatusFilter },
  setup() {
    const store = useInvoiceStore()
    const { openModal } = useModalStore()
    const { router } = useRoute()

    const search = ref('')
    const statusFilter = ref<InvoiceStatus | undefined>(undefined)
    const tableOptions = ref({ page: 1, itemsPerPage: 25 })

    const headers = [
      { text: 'Nummer', value: 'number' },
      { text: 'Relatie', value: 'contactName' },
      { text: 'Datum', value: 'issueDate' },
      { text: 'Vervaldatum', value: 'dueDate' },
      { text: 'Bedrag', value: 'totalAmount', align: 'end' },
      { text: 'Status', value: 'status' },
    ]

    function isOverdue(invoice: Invoice): boolean {
      return invoice.status === 'overdue'
    }

    function navigateToDetail(invoice: Invoice): void {
      router.push({ name: 'invoice-detail', params: { id: invoice.id } })
    }

    function openCreateModal(): void {
      openModal('invoice-create')
    }

    function openImportModal(): void {
      openModal('invoice-import-csv')
    }

    async function downloadTemplate(): Promise<void> {
      const blob = await store.downloadCsvTemplate()
      saveAs(blob, 'yuki-factuur-template.csv')
    }

    watch(
      [search, statusFilter, tableOptions],
      () => {
        store.currentPage = tableOptions.value.page
        store.pageSize = tableOptions.value.itemsPerPage
        store.fetchInvoices({ search: search.value, status: statusFilter.value })
      },
      { immediate: true }
    )

    return {
      store,
      search,
      statusFilter,
      tableOptions,
      headers,
      isOverdue,
      navigateToDetail,
      openCreateModal,
      openImportModal,
      downloadTemplate,
      formatCurrency,
      formatDate,
    }
  },
})
</script>
