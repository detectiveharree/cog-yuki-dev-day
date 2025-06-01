import { describe, it, expect } from 'vitest'
import { formatCurrency, formatDate, formatIban, formatPercentage } from '@/utils/formatters'

describe('formatCurrency', () => {
  it('formats a positive amount in EUR', () => {
    const result = formatCurrency(1234.56)
    expect(result).toContain('1.234,56')
    expect(result).toContain('€')
  })

  it('formats zero', () => {
    const result = formatCurrency(0)
    expect(result).toContain('0,00')
  })

  it('formats negative amounts', () => {
    const result = formatCurrency(-500)
    expect(result).toContain('500,00')
  })
})

describe('formatDate', () => {
  it('formats an ISO date string to Dutch short format', () => {
    const result = formatDate('2024-03-15')
    expect(result).toBeTruthy()
    expect(result).toContain('15')
    expect(result).toContain('3')
  })
})

describe('formatIban', () => {
  it('adds spaces every 4 characters', () => {
    expect(formatIban('NL91INGB0001234567')).toBe('NL91 INGB 0001 2345 67')
  })
})

describe('formatPercentage', () => {
  it('formats a number as percentage', () => {
    const result = formatPercentage(21)
    expect(result).toContain('21')
    expect(result).toContain('%')
  })
})
