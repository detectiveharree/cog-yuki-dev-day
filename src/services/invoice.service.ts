import api from './api'
import type { Invoice, InvoiceFilter, RecurringInvoice } from '@/types/invoice'

interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

export const invoiceService = {
  async getInvoices(filter: InvoiceFilter): Promise<PaginatedResponse<Invoice>> {
    const { data } = await api.get<PaginatedResponse<Invoice>>('/invoices', { params: filter })
    return data
  },

  async getInvoice(id: string): Promise<Invoice> {
    const { data } = await api.get<Invoice>(`/invoices/${id}`)
    return data
  },

  async createInvoice(invoice: Partial<Invoice>): Promise<Invoice> {
    const { data } = await api.post<Invoice>('/invoices', invoice)
    return data
  },

  async updateInvoice(id: string, invoice: Partial<Invoice>): Promise<Invoice> {
    const { data } = await api.put<Invoice>(`/invoices/${id}`, invoice)
    return data
  },

  async deleteInvoice(id: string): Promise<void> {
    await api.delete(`/invoices/${id}`)
  },

  async getRecurringInvoices(): Promise<RecurringInvoice[]> {
    const { data } = await api.get<RecurringInvoice[]>('/invoices/recurring')
    return data
  },

  async downloadCsvTemplate(): Promise<Blob> {
    const { data } = await api.get('/invoices/csv-template', {
      responseType: 'blob',
      headers: { 'Accept': 'text/csv' },
    })
    return new Blob([data], { type: 'text/csv;charset=utf-8' })
  },

  async importFromCsv(file: File): Promise<{ imported: number; errors: string[] }> {
    const formData = new FormData()
    formData.append('file', file)
    const { data } = await api.post('/invoices/import-csv', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return data
  },

  async sendInvoice(id: string): Promise<void> {
    await api.post(`/invoices/${id}/send`)
  },

  async markAsPaid(id: string, paymentDate: string): Promise<Invoice> {
    const { data } = await api.post<Invoice>(`/invoices/${id}/mark-paid`, { paymentDate })
    return data
  },
}
