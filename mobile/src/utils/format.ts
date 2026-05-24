import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/zh-cn'

dayjs.extend(relativeTime)
dayjs.locale('zh-cn')

/** Format currency amount (yuan) */
export function formatMoney(amount: number, decimals = 2): string {
  return `¥${amount.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

/** Format currency amount (fen to yuan) */
export function formatFenToYuan(fen: number): string {
  return formatMoney(fen / 100)
}

/** Format date with pattern */
export function formatDate(date: string | Date, pattern = 'YYYY-MM-DD HH:mm'): string {
  return dayjs(date).format(pattern)
}

/** Format relative time (e.g. "3 hours ago") */
export function formatRelativeTime(date: string | Date): string {
  const diff = dayjs().diff(dayjs(date), 'minute')
  if (diff < 1) return '刚刚'
  if (diff < 60) return `${diff}分钟前`
  return dayjs(date).fromNow()
}

/** Format large numbers (1.2万, 3.5亿) */
export function formatNumber(num: number): string {
  if (num >= 100_000_000) return `${(num / 100_000_000).toFixed(1)}亿`
  if (num >= 10_000) return `${(num / 10_000).toFixed(1)}万`
  return num.toLocaleString('zh-CN')
}

/** Format phone number with mask (138****1234) */
export function formatPhoneMask(phone: string): string {
  if (phone.length !== 11) return phone
  return `${phone.slice(0, 3)}****${phone.slice(7)}`
}

/** Truncate text with ellipsis */
export function formatEllipsis(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

/** Format file size */
export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes}B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)}KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)}MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)}GB`
}

/** Format duration (seconds to mm:ss or hh:mm:ss) */
export function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = Math.floor(seconds % 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`
  return `${pad(m)}:${pad(s)}`
}
