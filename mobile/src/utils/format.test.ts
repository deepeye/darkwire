import { describe, it, expect } from 'vitest'
import { formatMoney, formatNumber, formatPhoneMask, formatEllipsis, formatFileSize, formatDuration } from '@/utils/format'

describe('formatMoney', () => {
  it('formats yuan with comma separators', () => {
    expect(formatMoney(12345.67)).toBe('¥12,345.67')
  })
  it('formats with custom decimals', () => {
    expect(formatMoney(100, 0)).toBe('¥100')
  })
})

describe('formatNumber', () => {
  it('formats numbers under 1万', () => {
    expect(formatNumber(9999)).toBe('9,999')
  })
  it('formats 万', () => {
    expect(formatNumber(15000)).toBe('1.5万')
  })
  it('formats 亿', () => {
    expect(formatNumber(200000000)).toBe('2.0亿')
  })
})

describe('formatPhoneMask', () => {
  it('masks middle digits', () => {
    expect(formatPhoneMask('13812345678')).toBe('138****5678')
  })
  it('returns unchanged for non-11-digit', () => {
    expect(formatPhoneMask('123')).toBe('123')
  })
})

describe('formatEllipsis', () => {
  it('truncates long text', () => {
    expect(formatEllipsis('abcdefghij', 5)).toBe('abcde...')
  })
  it('returns unchanged if within limit', () => {
    expect(formatEllipsis('abc', 5)).toBe('abc')
  })
})

describe('formatFileSize', () => {
  it('formats bytes', () => {
    expect(formatFileSize(500)).toBe('500B')
  })
  it('formats KB', () => {
    expect(formatFileSize(1500)).toBe('1.5KB')
  })
  it('formats MB', () => {
    expect(formatFileSize(1500000)).toBe('1.5MB')
  })
})

describe('formatDuration', () => {
  it('formats mm:ss', () => {
    expect(formatDuration(125)).toBe('02:05')
  })
  it('formats hh:mm:ss', () => {
    expect(formatDuration(3661)).toBe('01:01:01')
  })
})