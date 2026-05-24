import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setStorage, removeStorage, getSecureStorage, setSecureStorage, removeSecureStorage } from '@/utils/storage'
import { STORAGE_KEYS } from '@/constants/api'
import type { UserInfo } from '@/api/types/user'

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref<string>('')
  const refreshTokenValue = ref<string>('')
  const userInfo = ref<UserInfo | null>(null)

  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const nickname = computed(() => userInfo.value?.nickname ?? '')
  const avatar = computed(() => userInfo.value?.avatar ?? '')

  // Actions
  function setTokens(accessToken: string, refreshToken: string) {
    token.value = accessToken
    refreshTokenValue.value = refreshToken
    setStorage(STORAGE_KEYS.ACCESS_TOKEN, accessToken)
    setSecureStorage(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
  }

  function setUserInfo(info: UserInfo) {
    userInfo.value = info
    setStorage(STORAGE_KEYS.USER_INFO, info)
  }

  function logout() {
    token.value = ''
    refreshTokenValue.value = ''
    userInfo.value = null
    removeStorage(STORAGE_KEYS.ACCESS_TOKEN)
    removeSecureStorage(STORAGE_KEYS.REFRESH_TOKEN)
    removeStorage(STORAGE_KEYS.USER_INFO)
  }

  /** Restore session from storage (call on app launch) */
  function restoreSession() {
    const savedToken = getStorage<string>(STORAGE_KEYS.ACCESS_TOKEN)
    const savedRefreshToken = getSecureStorage(STORAGE_KEYS.REFRESH_TOKEN)
    const savedUserInfo = getStorage<UserInfo>(STORAGE_KEYS.USER_INFO)

    if (savedToken) {
      token.value = savedToken
    }
    if (savedRefreshToken) {
      refreshTokenValue.value = savedRefreshToken
    }
    if (savedUserInfo) {
      userInfo.value = savedUserInfo
    }
  }

  return {
    token,
    refreshTokenValue,
    userInfo,
    isLoggedIn,
    nickname,
    avatar,
    setTokens,
    setUserInfo,
    logout,
    restoreSession,
  }
}, {
  persist: {
    pick: ['token', 'userInfo'],
  },
})
