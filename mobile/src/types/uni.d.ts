/// <reference types="@dcloudio/types" />

/** Extend UniApp login result for App platform */
declare namespace UniApp {
  interface LoginRes {
    code: string
    authResult?: Record<string, string>
    accessToken?: string
  }
}

/** Extend uni global with App-only APIs */
declare const plus: {
  push: {
    addEventListener(event: string, callback: (msg: unknown) => void): void
  }
  runtime: {
    version: string
  }
  storage: {
    getItem(key: string): string | null
    setItem(key: string, value: string): void
    removeItem(key: string): void
  }
}

declare const wx: {
  login(opts: { success: (res: { code: string }) => void; fail: (err: { errMsg: string }) => void }): void
  requestSubscribeMessage(opts: {
    tmplIds: string[]
    success: (res: Record<string, string>) => void
    fail: (err: { errMsg: string }) => void
  }): void
  cloud: {
    callFunction(opts: { name: string; data?: Record<string, unknown> }): Promise<{ result: unknown }>
  }
  getSystemInfoSync(): {
    statusBarHeight: number
    safeArea: { top: number; bottom: number; left: number; right: number }
  }
}
