<template>
  <view class="page-container">
    <NavBar title="关于" />
    <view class="about card">
      <image src="/static/images/logo.png" class="about__logo" mode="aspectFit" />
      <text class="about__name">MobileApp</text>
      <text class="about__version">v{{ version }}</text>
    </view>
    <view class="about-links card">
      <view class="link-item" @tap="openLink('terms')">
        <text>用户协议</text>
        <u-icon name="arrow-right" size="16" color="#c0c4cc" />
      </view>
      <view class="link-item" @tap="openLink('privacy')">
        <text>隐私政策</text>
        <u-icon name="arrow-right" size="16" color="#c0c4cc" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import NavBar from '@/components/layout/NavBar.vue'
import { useRouter } from '@/composables/useRouter'

const version = '0.1.0'
const router = useRouter()

function openLink(type: string) {
  router.push('/pages/webview/index', { url: type === 'terms' ? '/terms' : '/privacy' })
}
</script>

<style lang="scss" scoped>
.about {
  @include flex-center;
  @include flex-column;
  padding: 80rpx $spacing-lg;

  &__logo { width: 160rpx; height: 160rpx; margin-bottom: $spacing-lg; }
  &__name { font-size: $font-size-xl; font-weight: $font-weight-semibold; color: $color-text-primary; }
  &__version { font-size: $font-size-sm; color: $color-text-secondary; margin-top: $spacing-sm; }
}

.link-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-lg 0;
  @include hairline(bottom);
  @include clickable;
}
</style>