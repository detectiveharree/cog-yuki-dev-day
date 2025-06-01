import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useInvoiceStore } from '@/stores/invoices'

vi.mock('@/services/invoice.service', () => ({
  invoiceService: {
    getInvoices: vi.fn().mockResolvedValue({
      items: [
        { id: '1', number: 'F-001', status: 'open', amountDue: 500, totalAmount: 500 },
        { id: '2', number: 'F-002', status: 'paid', amountDue: 0, totalAmount: 300 },
        { id: '3', number: 'F-003', status: 'overdue', amountDue: 1200, totalAmount: 1200 },
      ],
      total: 3,
    }),
    getRecurringInvoices: vi.fn().mockResolvedValue([
      { id: 'r1', contactName: 'Test', frequency: 'monthly', active: true, totalAmount: 100 },
    ]),
    downloadCsvTemplate: vi.fn().mockResolvedValue(new Blob([''])),
    importFromCsv: vi.fn().mockResolvedValue({ imported: 5, errors: [] }),
  },
}))

describe('useInvoiceStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('fetches invoices and updates state', async () => {
    const store = useInvoiceStore()
    await store.fetchInvoices()
    expect(store.invoices).toHaveLength(3)
    expect(store.totalCount).toBe(3)
  })

  it('computes unpaid invoices correctly', async () => {
    const store = useInvoiceStore()
    await store.fetchInvoices()
    expect(store.unpaidInvoices).toHaveLength(2)
  })

  it('computes total outstanding', async () => {
    const store = useInvoiceStore()
    await store.fetchInvoices()
    expect(store.totalOutstanding).toBe(1700)
  })

  it('fetches recurring invoices', async () => {
    const store = useInvoiceStore()
    await store.fetchRecurringInvoices()
    expect(store.recurringInvoices).toHaveLength(1)
    expect(store.recurringInvoices[0].frequency).toBe('monthly')
  })
})
