import { useUserStore } from '@/stores/modules/user'

interface RequestConfig {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: Record<string, unknown>
  header?: Record<string, string>
  /** skip auto-inject token */
  skipAuth?: boolean
  /** skip auto loading indicator */
  skipLoading?: boolean
  /** request timeout ms */
  timeout?: number
  /** retry count for 401 after token refresh */
  _retryCount?: number
}

interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

let loadingCount = 0

function showLoading() {
  if (loadingCount === 0) {
    uni.showLoading({ title: '加载中...', mask: true })
  }
  loadingCount++
}

function hideLoading() {
  loadingCount = Math.max(0, loadingCount - 1)
  if (loadingCount === 0) {
    uni.hideLoading()
  }
}

let isRefreshing = false
let refreshQueue: Array<{
  resolve: (token: string) => void
  reject: (err: Error) => void
}> = []

async function refreshAccessToken(): Promise<string> {
  const userStore = useUserStore()
  const refreshToken = userStore.refreshTokenValue
  if (!refreshToken) {
    throw new Error('No refresh token')
  }

  const res = await uni.request({
    url: `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
    method: 'POST',
    data: { refreshToken },
  })

  const body = res.data as ApiResponse<{ accessToken: string; refreshToken: string }>
  if (body.code !== 0) {
    throw new Error(body.message || 'Token refresh failed')
  }

  userStore.setTokens(body.data.accessToken, body.data.refreshToken)
  return body.data.accessToken
}

function handleTokenRefresh(): Promise<string> {
  if (isRefreshing) {
    return new Promise<string>((resolve, reject) => {
      refreshQueue.push({ resolve, reject })
    })
  }

  isRefreshing = true
  return refreshAccessToken()
    .then((token) => {
      refreshQueue.forEach(({ resolve }) => resolve(token))
      refreshQueue = []
      return token
    })
    .catch((err: Error) => {
      refreshQueue.forEach(({ reject }) => reject(err))
      refreshQueue = []
      const userStore = useUserStore()
      userStore.logout()
      uni.reLaunch({ url: '/pages/login/index' })
      throw err
    })
    .finally(() => {
      isRefreshing = false
    })
}

export function request<T = unknown>(config: RequestConfig): Promise<T> {
  const {
    url,
    method = 'GET',
    data,
    header = {},
    skipAuth = false,
    skipLoading = false,
    timeout = 30000,
  } = config

  if (!skipLoading) showLoading()

  const fullUrl = url.startsWith('http') ? url : `${import.meta.env.VITE_API_BASE_URL}${url}`

  if (!skipAuth) {
    const userStore = useUserStore()
    const token = userStore.token
    if (token) {
      header['Authorization'] = `Bearer ${token}`
    }
  }

  header['X-Device-Info'] = getDeviceInfo()

  return new Promise<T>((resolve, reject) => {
    uni.request({
      url: fullUrl,
      method,
      data,
      header,
      timeout,
      success: (res) => {
        if (res.statusCode === 401 && !skipAuth) {
          const retryCount = config._retryCount ?? 0
          if (retryCount >= 1) {
            // Already retried after refresh — force logout
            const userStore = useUserStore()
            userStore.logout()
            uni.reLaunch({ url: '/pages/login/index' })
            reject(new Error('Authentication failed'))
            return
          }
          handleTokenRefresh()
            .then((newToken) => {
              header['Authorization'] = `Bearer ${newToken}`
              request<T>({ ...config, header, _retryCount: retryCount + 1 }).then(resolve).catch(reject)
            })
            .catch(reject)
          return
        }

        if (res.statusCode !== 200) {
          const errMsg = `HTTP Error: ${res.statusCode}`
          uni.showToast({ title: errMsg, icon: 'none' })
          reject(new Error(errMsg))
          return
        }

        const body = res.data as ApiResponse<T>
        if (body.code !== 0) {
          uni.showToast({ title: body.message || '请求失败', icon: 'none' })
          reject(new Error(body.message))
          return
        }

        resolve(body.data)
      },
      fail: (err) => {
        uni.showToast({ title: '网络异常，请稍后重试', icon: 'none' })
        reject(new Error(err.errMsg))
      },
      complete: () => {
        if (!skipLoading) hideLoading()
      },
    })
  })
}

let cachedDeviceInfo: string | null = null

function getDeviceInfo(): string {
  if (cachedDeviceInfo) return cachedDeviceInfo
  const sysInfo = uni.getSystemInfoSync()
  cachedDeviceInfo = JSON.stringify({
    platform: sysInfo.platform,
    system: sysInfo.system,
    model: sysInfo.model,
    version: sysInfo.version,
  })
  return cachedDeviceInfo
}

export function get<T = unknown>(url: string, data?: Record<string, unknown>, config?: Partial<RequestConfig>): Promise<T> {
  return request<T>({ url, method: 'GET', data, ...config })
}

export function post<T = unknown>(url: string, data?: Record<string, unknown>, config?: Partial<RequestConfig>): Promise<T> {
  return request<T>({ url, method: 'POST', data, ...config })
}

export function put<T = unknown>(url: string, data?: Record<string, unknown>, config?: Partial<RequestConfig>): Promise<T> {
  return request<T>({ url, method: 'PUT', data, ...config })
}

export function del<T = unknown>(url: string, data?: Record<string, unknown>, config?: Partial<RequestConfig>): Promise<T> {
  return request<T>({ url, method: 'DELETE', data, ...config })
}
