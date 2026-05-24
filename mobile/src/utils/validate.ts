/** Chinese mobile phone number */
const PHONE_REGEX = /^1[3-9]\d{9}$/

/** Email address */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Chinese ID card number (18 digits) */
const ID_CARD_REGEX = /^\d{17}[\dXx]$/

/** URL */
const URL_REGEX = /^https?:\/\/.+\..+/

/** Verify Chinese mobile phone number */
export function isPhone(value: string): boolean {
  return PHONE_REGEX.test(value)
}

/** Verify email address */
export function isEmail(value: string): boolean {
  return EMAIL_REGEX.test(value)
}

/** Verify Chinese ID card number */
export function isIdCard(value: string): boolean {
  if (!ID_CARD_REGEX.test(value)) return false
  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  const checkCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2']
  let sum = 0
  for (let i = 0; i < 17; i++) {
    sum += parseInt(value[i], 10) * weights[i]
  }
  const checkCode = checkCodes[sum % 11]
  return value[17].toUpperCase() === checkCode
}

/** Verify URL format */
export function isUrl(value: string): boolean {
  return URL_REGEX.test(value)
}

/** Verify non-empty string */
export function isNonEmpty(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0
  if (Array.isArray(value)) return value.length > 0
  return value !== null && value !== undefined
}

/** Verify string length range */
export function isLength(value: string, min: number, max: number): boolean {
  return value.length >= min && value.length <= max
}

/** Verify numeric string */
export function isNumeric(value: string): boolean {
  return /^\d+$/.test(value)
}

/** Form validation rule type */
export interface ValidateRule {
  required?: boolean
  message: string
  validator?: (value: unknown) => boolean
}

/** Validate a value against rules, returns error message or null */
export function validate(value: unknown, rules: ValidateRule[]): string | null {
  for (const rule of rules) {
    if (rule.required && !isNonEmpty(value)) {
      return rule.message
    }
    if (rule.validator && !rule.validator(value)) {
      return rule.message
    }
  }
  return null
}
