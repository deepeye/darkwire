interface RouteQuery {
  [key: string]: string | number | boolean
}

const MAX_PAGE_STACK = 10

/** Unified router composable */
export function useRouter() {
  /** Navigate to a page */
  function push(url: string, query?: RouteQuery): void {
    const fullUrl = buildUrl(url, query)
    const pages = getCurrentPages()
    if (pages.length >= MAX_PAGE_STACK) {
      uni.redirectTo({ url: fullUrl })
    } else {
      uni.navigateTo({ url: fullUrl })
    }
  }

  /** Replace current page */
  function replace(url: string, query?: RouteQuery): void {
    const fullUrl = buildUrl(url, query)
    uni.redirectTo({ url: fullUrl })
  }

  /** Go back */
  function back(delta = 1): void {
    uni.navigateBack({ delta })
  }

  /** Switch to tab page */
  function tab(url: string): void {
    uni.switchTab({ url })
  }

  /** Re-launch to a page (clears page stack) */
  function reLaunch(url: string, query?: RouteQuery): void {
    const fullUrl = buildUrl(url, query)
    uni.reLaunch({ url: fullUrl })
  }

  return { push, replace, back, tab, reLaunch }
}

/** Build URL with encoded query params */
function buildUrl(url: string, query?: RouteQuery): string {
  if (!query || Object.keys(query).length === 0) return url

  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'object') {
      params.set(key, encodeURIComponent(JSON.stringify(value)))
    } else {
      params.set(key, String(value))
    }
  }

  return `${url}?${params.toString()}`
}

/** Parse query params from current page */
export function useRoute() {
  function getQuery<T = Record<string, string>>(): T {
    const pages = getCurrentPages()
    const currentPage = pages[pages.length - 1]
    if (!currentPage) return {} as T
    return (currentPage as unknown as { options: Record<string, string> }).options as T
  }

  return { getQuery }
}
