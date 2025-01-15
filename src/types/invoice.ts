export type InvoiceStatus = 'draft' | 'open' | 'paid' | 'overdue' | 'cancelled'

export interface Invoice {
  id: string
  number: string
  contactId: string
  contactName: string
  issueDate: string
  dueDate: string
  status: InvoiceStatus
  currency: string
  subtotal: number
  vatAmount: number
  totalAmount: number
  amountDue: number
  lines: InvoiceLine[]
  attachments: Attachment[]
  ledgerAccountId: string
}

export interface InvoiceLine {
  id: string
  description: string
  quantity: number
  unitPrice: number
  vatRate: number
  amount: number
  ledgerAccountCode: string
}

export interface RecurringInvoice {
  id: string
  contactId: string
  contactName: string
  frequency: 'weekly' | 'monthly' | 'quarterly' | 'yearly'
  nextDate: string
  templateLines: InvoiceLine[]
  active: boolean
  totalAmount: number
}

export interface InvoiceFilter {
  status?: InvoiceStatus
  contactId?: string
  dateFrom?: string
  dateTo?: string
  search?: string
  page?: number
  pageSize?: number
}

export interface Attachment {
  id: string
  fileName: string
  mimeType: string
  url: string
  uploadedAt: string
}
