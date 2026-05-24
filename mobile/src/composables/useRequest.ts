import { ref, readonly } from 'vue'
import type { Ref } from 'vue'
import { request, type RequestConfig } from '@/utils/request'

interface UseRequestReturn<T> {
  data: Ref<T | null>
  loading: Ref<boolean>
  error: Ref<Error | null>
  execute: (overrideConfig?: Partial<RequestConfig>) => Promise<T>
  refresh: () => Promise<T>
}

/** Composable for managing request state (loading / error / data) */
export function useRequest<T = unknown>(
  config: RequestConfig,
  options?: {
    immediate?: boolean
    initialData?: T
    onSuccess?: (data: T) => void
    onError?: (error: Error) => void
  }
): UseRequestReturn<T> {
  const data = ref<T | null>(options?.initialData ?? null) as Ref<T | null>
  const loading = ref(false)
  const error = ref<Error | null>(null)

  async function execute(overrideConfig?: Partial<RequestConfig>): Promise<T> {
    loading.value = true
    error.value = null
    try {
      const mergedConfig = { ...config, ...overrideConfig }
      const result = await request<T>(mergedConfig)
      data.value = result
      options?.onSuccess?.(result)
      return result
    } catch (err) {
      const errObj = err instanceof Error ? err : new Error(String(err))
      error.value = errObj
      options?.onError?.(errObj)
      throw err
    } finally {
      loading.value = false
    }
  }

  async function refresh(): Promise<T> {
    return execute()
  }

  if (options?.immediate) {
    execute()
  }

  return {
    data,
    loading: readonly(loading) as Ref<boolean>,
    error: readonly(error) as Ref<Error | null>,
    execute,
    refresh,
  }
}
