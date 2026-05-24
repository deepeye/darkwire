import { ref, readonly } from 'vue'
import type { Ref } from 'vue'
import { isMpWeixin, isApp } from '@/utils/platform'

interface LocationResult {
  latitude: number
  longitude: number
  address?: string
  province?: string
  city?: string
  district?: string
}

/** Location composable */
export function useLocation() {
  const location = ref<LocationResult | null>(null)
  const loading = ref(false)
  const error = ref<Error | null>(null)

  /** Get current location */
  async function getLocation(highAccuracy = false): Promise<LocationResult> {
    loading.value = true
    error.value = null

    try {
      const result = await new Promise<UniApp.GetLocationSuccessRes>((resolve, reject) => {
        uni.getLocation({
          type: 'gcj02',
          isHighAccuracy: highAccuracy,
          highAccuracyExpireTime: highAccuracy ? 10000 : undefined,
          success: resolve,
          fail: reject,
        })
      })

      const loc: LocationResult = {
        latitude: result.latitude,
        longitude: result.longitude,
      }

      location.value = loc
      return loc
    } catch (err) {
      const errObj = err instanceof Error ? err : new Error(String(err))
      error.value = errObj

      // #ifdef MP-WEIXIN
      if (String(err).includes('auth deny')) {
        uni.showModal({
          title: '位置权限',
          content: '需要获取您的位置信息，请在设置中开启',
          confirmText: '去设置',
          success: (res) => {
            if (res.confirm) {
              uni.openSetting({})
            }
          },
        })
      }
      // #endif

      throw errObj
    } finally {
      loading.value = false
    }
  }

  /** Reverse geocode coordinates to address (requires map SDK) */
  async function reverseGeocode(latitude: number, longitude: number): Promise<string> {
    // This would call a map SDK (Tencent/Amap) reverse geocoding API
    // Placeholder: return formatted coordinates
    return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
  }

  /** Open map navigation */
  function openNavigation(latitude: number, longitude: number, name: string): void {
    uni.openLocation({
      latitude,
      longitude,
      name,
      scale: 15,
    })
  }

  /** Start background location tracking (App only) */
  function startBackgroundLocation(): void {
    // #ifdef APP-PLUS
    uni.startLocationUpdate({
      type: 'gcj02',
      success: () => {
        uni.onLocationChange((res) => {
          location.value = {
            latitude: res.latitude,
            longitude: res.longitude,
          }
        })
      },
      fail: (err) => {
        console.error('Start background location failed:', err)
      },
    })
    // #endif
  }

  /** Stop background location tracking (App only) */
  function stopBackgroundLocation(): void {
    // #ifdef APP-PLUS
    uni.stopLocationUpdate({
      success: () => {},
      fail: () => {},
    })
    // #endif
  }

  return {
    location: readonly(location) as Ref<LocationResult | null>,
    loading: readonly(loading) as Ref<boolean>,
    error: readonly(error) as Ref<Error | null>,
    getLocation,
    reverseGeocode,
    openNavigation,
    startBackgroundLocation,
    stopBackgroundLocation,
  }
}
