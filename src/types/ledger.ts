export interface LedgerAccount {
  id: string
  code: string
  name: string
  type: LedgerAccountType
  parentId: string | null
  balance: number
  children: LedgerAccount[]
}

export type LedgerAccountType =
  | 'assets'
  | 'liabilities'
  | 'equity'
  | 'revenue'
  | 'expenses'

export interface JournalEntry {
  id: string
  date: string
  description: string
  reference: string
  lines: JournalLine[]
  posted: boolean
}

export interface JournalLine {
  ledgerAccountId: string
  ledgerAccountCode: string
  ledgerAccountName: string
  debit: number
  credit: number
  description: string
}

export interface BankStatement {
  id: string
  bankAccountId: string
  bankAccountName: string
  startDate: string
  endDate: string
  openingBalance: number
  closingBalance: number
  transactions: BankTransaction[]
  reconciled: boolean
}

export interface BankTransaction {
  id: string
  date: string
  description: string
  amount: number
  contraAccountName: string
  contraAccountIban: string
  matched: boolean
  matchedJournalEntryId: string | null
}
