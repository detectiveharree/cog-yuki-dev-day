import api from './api'

export interface VatReport {
  period: string
  salesVat: number
  purchaseVat: number
  vatDue: number
  submitted: boolean
  submittedAt: string | null
}

export interface BalanceSheet {
  date: string
  assets: BalanceCategory[]
  liabilities: BalanceCategory[]
  equity: BalanceCategory[]
  totalAssets: number
  totalLiabilitiesAndEquity: number
}

export interface BalanceCategory {
  name: string
  code: string
  amount: number
  children: BalanceCategory[]
}

export interface ProfitLoss {
  periodStart: string
  periodEnd: string
  revenue: ProfitLossCategory[]
  expenses: ProfitLossCategory[]
  totalRevenue: number
  totalExpenses: number
  netResult: number
}

export interface ProfitLossCategory {
  name: string
  code: string
  amount: number
}

export const reportService = {
  async getVatReport(year: number, quarter: number): Promise<VatReport> {
    const { data } = await api.get<VatReport>('/reports/vat', { params: { year, quarter } })
    return data
  },

  async submitVatReport(year: number, quarter: number): Promise<void> {
    await api.post('/reports/vat/submit', { year, quarter })
  },

  async getBalanceSheet(date: string): Promise<BalanceSheet> {
    const { data } = await api.get<BalanceSheet>('/reports/balance-sheet', { params: { date } })
    return data
  },

  async getProfitLoss(periodStart: string, periodEnd: string): Promise<ProfitLoss> {
    const { data } = await api.get<ProfitLoss>('/reports/profit-loss', {
      params: { periodStart, periodEnd },
    })
    return data
  },

  async exportReport(type: 'vat' | 'balance' | 'profit-loss', params: Record<string, string>): Promise<Blob> {
    const { data } = await api.get(`/reports/${type}/export`, {
      params,
      responseType: 'blob',
    })
    return data
  },
}
