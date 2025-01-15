import { DateTime } from 'luxon'

export function formatCurrency(amount: number, currency = 'EUR'): string {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency }).format(amount)
}

export function formatDate(date: string): string {
  return DateTime.fromISO(date).toLocaleString(DateTime.DATE_SHORT)
}

export function formatDateTime(date: string): string {
  return DateTime.fromISO(date).toLocaleString(DateTime.DATETIME_SHORT)
}

export function formatPercentage(value: number): string {
  return new Intl.NumberFormat('nl-NL', { style: 'percent', minimumFractionDigits: 1 }).format(value / 100)
}

export function formatIban(iban: string): string {
  return iban.replace(/(.{4})/g, '$1 ').trim()
}
