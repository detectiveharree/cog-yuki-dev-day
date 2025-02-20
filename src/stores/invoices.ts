import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { invoiceService } from '@/services/invoice.service'
import type { Invoice, InvoiceFilter, RecurringInvoice } from '@/types/invoice'

export const useInvoiceStore = defineStore('invoices', () => {
  const invoices = ref<Invoice[]>([])
  const recurringInvoices = ref<RecurringInvoice[]>([])
  const loading = ref(false)
  const totalCount = ref(0)
  const currentPage = ref(1)
  const pageSize = ref(25)

  const unpaidInvoices = computed(() =>
    invoices.value.filter((inv) => inv.status === 'open' || inv.status === 'overdue')
  )

  const totalOutstanding = computed(() =>
    unpaidInvoices.value.reduce((sum, inv) => sum + inv.amountDue, 0)
  )

  async function fetchInvoices(filter?: InvoiceFilter): Promise<void> {
    loading.value = true
    const response = await invoiceService.getInvoices({
      page: currentPage.value,
      pageSize: pageSize.value,
      ...filter,
    })
    invoices.value = response.items
    totalCount.value = response.total
    loading.value = false
  }

  async function fetchRecurringInvoices(): Promise<void> {
    loading.value = true
    recurringInvoices.value = await invoiceService.getRecurringInvoices()
    loading.value = false
  }

  async function downloadCsvTemplate(): Promise<Blob> {
    return invoiceService.downloadCsvTemplate()
  }

  async function importFromCsv(file: File): Promise<{ imported: number; errors: string[] }> {
    return invoiceService.importFromCsv(file)
  }

  return {
    invoices,
    recurringInvoices,
    loading,
    totalCount,
    currentPage,
    pageSize,
    unpaidInvoices,
    totalOutstanding,
    fetchInvoices,
    fetchRecurringInvoices,
    downloadCsvTemplate,
    importFromCsv,
  }
})
