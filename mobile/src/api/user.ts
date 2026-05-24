import { get, post, put } from '@/utils/request'
import { API } from '@/constants/api'
import type { UserInfo, LoginResult, ProfileUpdateParams } from './types/user'

/** WeChat login */
export function wechatLogin(code: string) {
  return post<LoginResult>(API.AUTH_WECHAT_LOGIN, { code })
}

/** Phone + SMS login */
export function phoneLogin(phone: string, smsCode: string) {
  return post<LoginResult>(API.AUTH_PHONE_LOGIN, { phone, code: smsCode })
}

/** Request SMS code */
export function requestSmsCode(phone: string) {
  return post<void>(API.AUTH_SMS_CODE, { phone })
}

/** Refresh token */
export function refreshToken(refreshTokenValue: string) {
  return post<LoginResult>(API.AUTH_REFRESH, { refreshToken: refreshTokenValue })
}

/** Get user profile */
export function getUserProfile() {
  return get<UserInfo>(API.USER_PROFILE)
}

/** Update user profile */
export function updateUserProfile(data: ProfileUpdateParams) {
  return put<UserInfo>(API.USER_UPDATE, data)
}

/** Update avatar */
export function updateAvatar(filePath: string) {
  return post<UserInfo>(API.USER_AVATAR, { filePath })
}

/** Logout */
export function logout() {
  return post<void>(API.AUTH_LOGOUT, {}, { skipAuth: true, skipLoading: true })
}
