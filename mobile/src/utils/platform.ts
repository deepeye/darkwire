export type Platform = 'mp-weixin' | 'app' | 'h5' | 'unknown'

/** Get current runtime platform */
export function getPlatform(): Platform {
  // #ifdef MP-WEIXIN
  return 'mp-weixin'
  // #endif
  // #ifdef APP-PLUS
  return 'app'
  // #endif
  // #ifdef H5
  return 'h5'
  // #endif
  return 'unknown'
}

/** Check if running in WeChat Mini Program */
export function isMpWeixin(): boolean {
  return getPlatform() === 'mp-weixin'
}

/** Check if running as native App */
export function isApp(): boolean {
  return getPlatform() === 'app'
}

/** Check if running as H5 web */
export function isH5(): boolean {
  return getPlatform() === 'h5'
}

/** Platform-aware login */
export async function platformLogin(): Promise<{ code: string; type: 'wechat' | 'phone' }> {
  // #ifdef MP-WEIXIN
  const loginRes = await new Promise<UniApp.LoginRes>((resolve, reject) => {
    uni.login({
      provider: 'weixin',
      success: resolve,
      fail: reject,
    })
  })
  return { code: loginRes.code, type: 'wechat' }
  // #endif

  // #ifdef APP-PLUS
  try {
    const loginRes = await new Promise<UniApp.LoginRes>((resolve, reject) => {
      uni.login({
        provider: 'weixin',
        success: resolve,
        fail: reject,
      })
    })
    return { code: loginRes.code, type: 'wechat' }
  } catch {
    // WeChat SDK not available on device — fall back to phone login
    return { code: '', type: 'phone' }
  }
  // #endif

  // #ifdef H5
  return { code: '', type: 'phone' }
  // #endif

  // Fallback for unmatched platform
  return { code: '', type: 'phone' }
}

/** Platform-aware payment */
export function platformPay(params: {
  provider: 'wxpay' | 'alipay'
  orderInfo: Record<string, unknown>
}): Promise<void> {
  return new Promise((resolve, reject) => {
    // #ifdef MP-WEIXIN
    uni.requestPayment({
      provider: 'wxpay',
      timeStamp: String(params.orderInfo.timeStamp),
      nonceStr: String(params.orderInfo.nonceStr),
      package: String(params.orderInfo.package),
      signType: String(params.orderInfo.signType ?? 'MD5'),
      paySign: String(params.orderInfo.paySign),
      success: () => resolve(),
      fail: (err) => reject(new Error(err.errMsg)),
    })
    // #endif

    // #ifdef APP-PLUS
    uni.requestPayment({
      provider: params.provider,
      orderInfo: JSON.stringify(params.orderInfo),
      success: () => resolve(),
      fail: (err) => reject(new Error(err.errMsg)),
    })
    // #endif

    // #ifdef H5
    reject(new Error('H5 does not support native payment'))
    // #endif
  })
}

/** Platform-aware share */
export function platformShare(params: {
  title: string
  path?: string
  imageUrl?: string
  summary?: string
}): void {
  // #ifdef MP-WEIXIN
  // Share is configured via onShareAppMessage / onShareTimeline in page
  console.warn('WeChat share must be configured via onShareAppMessage in page')
  // #endif

  // #ifdef APP-PLUS
  uni.share({
    provider: 'weixin',
    scene: 'WXSceneSession',
    type: 0,
    title: params.title,
    summary: params.summary ?? '',
    href: params.path ?? '',
    imageUrl: params.imageUrl ?? '',
    success: () => {},
    fail: () => {},
  })
  // #endif

  // #ifdef H5
  if (navigator.share) {
    navigator.share({
      title: params.title,
      url: params.path,
    }).catch(() => {})
  }
  // #endif
}

/** Platform-aware push notification setup */
export function setupPush(): void {
  // #ifdef APP-PLUS
  const push = plus.push
  push.addEventListener('click', (msg) => {
    console.log('Push clicked:', msg)
  })
  push.addEventListener('receive', (msg) => {
    console.log('Push received:', msg)
  })
  // #endif

  // #ifdef MP-WEIXIN
  // WeChat subscription messages require user interaction
  console.log('WeChat push: use requestSubscribeMessage API')
  // #endif
}

/** Get safe area insets */
export function getSafeAreaInsets(): {
  top: number
  bottom: number
  left: number
  right: number
} {
  const sysInfo = uni.getSystemInfoSync()
  return {
    top: sysInfo.safeArea?.top ?? sysInfo.statusBarHeight ?? 0,
    bottom: sysInfo.screenHeight - (sysInfo.safeArea?.bottom ?? sysInfo.screenHeight),
    left: sysInfo.safeArea?.left ?? 0,
    right: sysInfo.screenWidth - (sysInfo.safeArea?.right ?? sysInfo.screenWidth),
  }
}
