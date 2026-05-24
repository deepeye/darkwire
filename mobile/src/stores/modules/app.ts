import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { setStorage, getStorage } from '@/utils/storage'
import { ThemeMode } from '@/constants/enum'

export const useAppStore = defineStore('app', () => {
  // State
  const theme = ref<ThemeMode>(ThemeMode.System)
  const statusBarHeight = ref(0)
  const safeAreaInsets = ref({ top: 0, bottom: 0, left: 0, right: 0 })
  const networkType = ref('unknown')

  // Getters
  const isDark = computed(() => {
    if (theme.value === ThemeMode.System) {
      // #ifndef MP-WEIXIN
      return uni.getSystemInfoSync().osTheme === 'dark'
      // #endif
      // #ifdef MP-WEIXIN
      return uni.getSystemInfoSync().theme === 'dark'
      // #endif
    }
    return theme.value === ThemeMode.Dark
  })

  // Actions
  function setTheme(mode: ThemeMode) {
    theme.value = mode
    setStorage('theme', mode)
  }

  function initSystemInfo() {
    const sysInfo = uni.getSystemInfoSync()
    statusBarHeight.value = sysInfo.statusBarHeight ?? 0
    if (sysInfo.safeArea) {
      safeAreaInsets.value = {
        top: sysInfo.safeArea.top,
        bottom: sysInfo.screenHeight - sysInfo.safeArea.bottom,
        left: sysInfo.safeArea.left,
        right: sysInfo.screenWidth - sysInfo.safeArea.right,
      }
    }
  }

  function initNetwork() {
    uni.getNetworkType({
      success: (res) => {
        networkType.value = res.networkType
      },
    })

    uni.onNetworkStatusChange((res) => {
      networkType.value = res.networkType
      if (!res.isConnected) {
        uni.showToast({ title: '网络已断开', icon: 'none' })
      }
    })
  }

  function restoreState() {
    const savedTheme = getStorage<ThemeMode>('theme')
    if (savedTheme !== null) {
      theme.value = savedTheme
    }
  }

  return {
    theme,
    statusBarHeight,
    safeAreaInsets,
    networkType,
    isDark,
    setTheme,
    initSystemInfo,
    initNetwork,
    restoreState,
  }
})
