import { computed } from 'vue'
import { useUserStore } from '@/stores/modules/user'
import { platformLogin } from '@/utils/platform'
import { post } from '@/utils/request'
import { API } from '@/constants/api'

interface LoginResult {
  accessToken: string
  refreshToken: string
  userInfo: UserInfo
}

interface UserInfo {
  id: string
  nickname: string
  avatar: string
  phone: string
  role: number
}

/** Auth composable - login state & flows */
export function useAuth() {
  const userStore = useUserStore()

  const isLoggedIn = computed(() => !!userStore.token)
  const userInfo = computed(() => userStore.userInfo)

  /** Silent login (auto on app launch) */
  async function silentLogin(): Promise<boolean> {
    try {
      const loginParams = await platformLogin()
      if (loginParams.type === 'wechat' && loginParams.code) {
        const result = await post<LoginResult>(API.AUTH_WECHAT_LOGIN, {
          code: loginParams.code,
        }, { skipLoading: true })
        userStore.setTokens(result.accessToken, result.refreshToken)
        userStore.setUserInfo(result.userInfo)
        return true
      }
      return false
    } catch {
      return false
    }
  }

  /** Phone + SMS code login */
  async function phoneLogin(phone: string, code: string): Promise<boolean> {
    const result = await post<LoginResult>(API.AUTH_PHONE_LOGIN, {
      phone,
      code,
    })
    userStore.setTokens(result.accessToken, result.refreshToken)
    userStore.setUserInfo(result.userInfo)
    return true
  }

  /** Request SMS verification code */
  async function requestSmsCode(phone: string): Promise<void> {
    await post(API.AUTH_SMS_CODE, { phone })
  }

  /** Logout and clear state */
  async function logout(): Promise<void> {
    try {
      await post(API.AUTH_LOGOUT, {}, { skipAuth: true, skipLoading: true })
    } catch {
      // proceed even if API fails
    }
    userStore.logout()
  }

  /** Check auth and redirect to login if needed */
  function requireAuth(): boolean {
    if (!userStore.token) {
      uni.navigateTo({ url: '/pages/login/index' })
      return false
    }
    return true
  }

  return {
    isLoggedIn,
    userInfo,
    silentLogin,
    phoneLogin,
    requestSmsCode,
    logout,
    requireAuth,
  }
}
