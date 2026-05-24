/** User info returned from API */
export interface UserInfo {
  id: string
  nickname: string
  avatar: string
  phone: string
  role: number
  gender: number
  birthday: string
  signature: string
}

/** Login response */
export interface LoginResult {
  accessToken: string
  refreshToken: string
  userInfo: UserInfo
}

/** Profile update params */
export interface ProfileUpdateParams {
  nickname?: string
  avatar?: string
  gender?: number
  birthday?: string
  signature?: string
}
