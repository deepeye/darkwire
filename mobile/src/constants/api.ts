/** API route paths */
export const API = {
  // Auth
  AUTH_LOGIN: '/auth/login',
  AUTH_REFRESH: '/auth/refresh',
  AUTH_LOGOUT: '/auth/logout',
  AUTH_WECHAT_LOGIN: '/auth/wechat',
  AUTH_PHONE_LOGIN: '/auth/phone',
  AUTH_SMS_CODE: '/auth/sms-code',

  // User
  USER_PROFILE: '/user/profile',
  USER_UPDATE: '/user/update',
  USER_AVATAR: '/user/avatar',

  // Content
  CONTENT_LIST: '/content/list',
  CONTENT_DETAIL: '/content/detail',
  CONTENT_PUBLISH: '/content/publish',

  // Upload
  UPLOAD_TOKEN: '/upload/token',
  UPLOAD_CALLBACK: '/upload/callback',

  // Payment
  PAYMENT_CREATE: '/payment/create',
  PAYMENT_VERIFY: '/payment/verify',
} as const

/** Storage keys (all prefixed internally) */
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_INFO: 'user_info',
  THEME: 'theme',
  LOCALE: 'locale',
  SEARCH_HISTORY: 'search_history',
} as const
