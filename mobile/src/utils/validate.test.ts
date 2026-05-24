import { describe, it, expect } from 'vitest'
import { isPhone, isEmail, isIdCard, isUrl, isNonEmpty, isLength, isNumeric, validate } from '@/utils/validate'

describe('isPhone', () => {
  it('validates Chinese phone numbers', () => {
    expect(isPhone('13812345678')).toBe(true)
    expect(isPhone('12345678901')).toBe(false)
    expect(isPhone('19912345678')).toBe(true)
  })
})

describe('isEmail', () => {
  it('validates email format', () => {
    expect(isEmail('test@example.com')).toBe(true)
    expect(isEmail('invalid')).toBe(false)
  })
})

describe('isIdCard', () => {
  it('validates Chinese ID cards', () => {
    // Valid 18-digit ID (checksum = X)
    expect(isIdCard('11010119900307803X')).toBe(true)
    expect(isIdCard('12345678901234567')).toBe(false)
  })
})

describe('isUrl', () => {
  it('validates URLs', () => {
    expect(isUrl('https://example.com')).toBe(true)
    expect(isUrl('ftp://invalid')).toBe(false)
  })
})

describe('isNonEmpty', () => {
  it('checks non-empty values', () => {
    expect(isNonEmpty('hello')).toBe(true)
    expect(isNonEmpty('')).toBe(false)
    expect(isNonEmpty(null)).toBe(false)
    expect(isNonEmpty([1])).toBe(true)
  })
})

describe('validate', () => {
  it('returns error for required empty field', () => {
    const result = validate('', [{ required: true, message: '不能为空' }])
    expect(result).toBe('不能为空')
  })
  it('returns null for valid value', () => {
    const result = validate('13812345678', [{ validator: isPhone, message: '手机号格式错误' }])
    expect(result).toBeNull()
  })
})