const STORAGE_PREFIX = 'ma_'

function getKey(key: string): string {
  return `${STORAGE_PREFIX}${key}`
}

/** Get value from storage, with optional JSON parse */
export function getStorage<T = unknown>(key: string): T | null {
  try {
    const raw = uni.getStorageSync(getKey(key))
    if (raw === '' || raw === null || raw === undefined) return null
    return raw as T
  } catch {
    return null
  }
}

/** Set value to storage */
export function setStorage(key: string, value: unknown): void {
  try {
    uni.setStorageSync(getKey(key), value)
  } catch (err) {
    console.error(`Storage set failed: ${key}`, err)
  }
}

/** Remove value from storage */
export function removeStorage(key: string): void {
  try {
    uni.removeStorageSync(getKey(key))
  } catch (err) {
    console.error(`Storage remove failed: ${key}`, err)
  }
}

/** Clear all app storage */
export function clearStorage(): void {
  try {
    uni.clearStorageSync()
  } catch (err) {
    console.error('Storage clear failed', err)
  }
}

/** Obfuscation for sensitive values — prevents casual inspection, NOT cryptographic */
function obfuscate(value: string): string {
  const mask = 'ma_secure_key_2025'
  let result = ''
  for (let i = 0; i < value.length; i++) {
    result += String.fromCharCode((value.charCodeAt(i) ^ mask.charCodeAt(i % mask.length)) & 0xFF)
  }
  return btoa(result)
}

function deobfuscate(value: string): string {
  try {
    const decoded = atob(value)
    const mask = 'ma_secure_key_2025'
    let result = ''
    for (let i = 0; i < decoded.length; i++) {
      result += String.fromCharCode(decoded.charCodeAt(i) ^ mask.charCodeAt(i % mask.length))
    }
    return result
  } catch {
    return ''
  }
}

/** Get encrypted storage value */
export function getSecureStorage(key: string): string | null {
  const raw = getStorage<string>(`sec_${key}`)
  if (!raw) return null
  return deobfuscate(raw)
}

/** Set encrypted storage value */
export function setSecureStorage(key: string, value: string): void {
  setStorage(`sec_${key}`, obfuscate(value))
}

/** Remove encrypted storage value */
export function removeSecureStorage(key: string): void {
  removeStorage(`sec_${key}`)
}
