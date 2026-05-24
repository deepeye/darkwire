import type { ComponentCustomProperties } from 'vue'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $format: typeof import('@/utils/format')
    $validate: typeof import('@/utils/validate')
    $platform: typeof import('@/utils/platform')
  }
}

/** Vite env variables */
interface ImportMetaEnv {
  readonly VITE_APP_TITLE: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_CDN_URL: string
  readonly VITE_ENABLE_MOCK: string
  readonly VITE_ENABLE_VCONSOLE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
