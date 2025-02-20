import api from './api'
import type { LedgerAccount, JournalEntry, BankStatement } from '@/types/ledger'

export const ledgerService = {
  async getAccounts(): Promise<LedgerAccount[]> {
    const { data } = await api.get<LedgerAccount[]>('/ledger/accounts')
    return data
  },

  async getJournalEntries(params: {
    dateFrom: string
    dateTo: string
    accountId?: string
  }): Promise<JournalEntry[]> {
    const { data } = await api.get<JournalEntry[]>('/ledger/journal-entries', { params })
    return data
  },

  async createJournalEntry(entry: Partial<JournalEntry>): Promise<JournalEntry> {
    const { data } = await api.post<JournalEntry>('/ledger/journal-entries', entry)
    return data
  },

  async getBankStatements(bankAccountId: string): Promise<BankStatement[]> {
    const { data } = await api.get<BankStatement[]>(`/banking/${bankAccountId}/statements`)
    return data
  },

  async reconcileTransaction(transactionId: string, journalEntryId: string): Promise<void> {
    await api.post(`/banking/transactions/${transactionId}/reconcile`, { journalEntryId })
  },

  async autoReconcile(statementId: string): Promise<{ matched: number; unmatched: number }> {
    const { data } = await api.post(`/banking/statements/${statementId}/auto-reconcile`)
    return data
  },
}
