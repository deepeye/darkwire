<template>
  <view class="page-container">
    <NavBar title="设置" />
    <view class="settings-list card">
      <view class="settings-item" @tap="toggleTheme">
        <text class="settings-item__label">深色模式</text>
        <text class="settings-item__value">{{ themeLabel }}</text>
      </view>
      <view class="settings-item" @tap="clearCache">
        <text class="settings-item__label">清除缓存</text>
        <text class="settings-item__value">{{ cacheSize }}</text>
      </view>
      <view class="settings-item" @tap="goAbout">
        <text class="settings-item__label">关于</text>
        <u-icon name="arrow-right" size="16" color="#c0c4cc" />
      </view>
    </view>

    <view v-if="isLoggedIn" class="logout-section">
      <u-button type="error" @click="onLogout">退出登录</u-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import { useAuth } from '@/composables/useAuth'
import { useAppStore } from '@/stores/modules/app'
import { useRouter } from '@/composables/useRouter'
import { ThemeMode } from '@/constants/enum'
import { clearStorage } from '@/utils/storage'

const { isLoggedIn, logout } = useAuth()
const appStore = useAppStore()
const router = useRouter()

const themeLabel = computed(() => {
  const map = { [ThemeMode.Light]: '浅色', [ThemeMode.Dark]: '深色', [ThemeMode.System]: '跟随系统' }
  return map[appStore.theme] ?? '跟随系统'
})

const cacheSize = ref('0KB')

function toggleTheme() {
  const modes = [ThemeMode.System, ThemeMode.Light, ThemeMode.Dark]
  const currentIdx = modes.indexOf(appStore.theme)
  const next = modes[(currentIdx + 1) % modes.length]
  appStore.setTheme(next)
}

function clearCache() {
  uni.showModal({
    title: '确认清除',
    content: '将清除本地缓存数据，登录状态不受影响',
    success: (res) => {
      if (res.confirm) {
        clearStorage()
        cacheSize.value = '0KB'
        uni.showToast({ title: '缓存已清除', icon: 'success' })
      }
    },
  })
}

function goAbout() {
  router.push('/pages-user/about/index')
}

async function onLogout() {
  await logout()
  router.reLaunch('/pages/index/index')
}
</script>

<style lang="scss" scoped>
.settings-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-lg 0;
  @include hairline(bottom);
  @include clickable;

  &:last-child::after { display: none; }

  &__label {
    font-size: $font-size-md;
    color: $color-text-primary;
  }

  &__value {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }
}

.logout-section {
  padding: $spacing-xl;
  margin-top: $spacing-xl;
}
</style>