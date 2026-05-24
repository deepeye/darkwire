<template>
  <view class="page-container">
    <NavBar title="我的" :show-back="false" />

    <view v-if="isLoggedIn" class="profile card">
      <image :src="userInfo?.avatar || defaultAvatar" class="profile__avatar" mode="aspectFill" />
      <view class="profile__info">
        <text class="profile__name">{{ userInfo?.nickname || '用户' }}</text>
        <text class="profile__id">ID: {{ userInfo?.id }}</text>
      </view>
    </view>

    <view v-else class="login-entry card" @tap="goLogin">
      <image :src="defaultAvatar" class="profile__avatar" mode="aspectFill" />
      <view class="profile__info">
        <text class="profile__name">点击登录</text>
      </view>
      <u-icon name="arrow-right" :size="18" color="#909399" />
    </view>

    <!-- Menu list -->
    <view class="menu card">
      <view
        v-for="item in menuList"
        :key="item.key"
        class="menu-item"
        @tap="onMenuTap(item)"
      >
        <u-icon :name="item.icon" :size="22" :color="item.color || '#606266'" />
        <text class="menu-item__label">{{ item.label }}</text>
        <u-icon name="arrow-right" :size="16" color="#c0c4cc" />
      </view>
    </view>

    <SafeArea />
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import SafeArea from '@/components/layout/SafeArea.vue'
import { useAuth } from '@/composables/useAuth'
import { useRouter } from '@/composables/useRouter'

const defaultAvatar = '/static/images/default-avatar.png'

const { isLoggedIn, userInfo } = useAuth()
const router = useRouter()

const menuList = [
  { key: 'orders', icon: 'order', label: '我的订单', color: '#ff9900' },
  { key: 'collection', icon: 'star', label: '我的收藏', color: '#fa3534' },
  { key: 'history', icon: 'clock', label: '浏览历史', color: '#2979ff' },
  { key: 'settings', icon: 'setting', label: '设置', color: '#909399' },
  { key: 'about', icon: 'info-circle', label: '关于', color: '#19be6b' },
]

function goLogin() {
  router.push('/pages/login/index')
}

function onMenuTap(item: { key: string }) {
  if (!isLoggedIn.value) {
    goLogin()
    return
  }
  const subRoutes: Record<string, string> = {
    settings: '/pages-user/settings/index',
    about: '/pages-user/about/index',
    orders: '/pages-user/orders/index',
    collection: '/pages-user/collection/index',
    history: '/pages-user/history/index',
    profile: '/pages-user/profile/index',
  }
  router.push(subRoutes[item.key] ?? `/pages-user/${item.key}/index`)
}
</script>

<style lang="scss" scoped>
.profile {
  display: flex;
  align-items: center;
  margin-top: $spacing-md;

  &__avatar {
    width: 120rpx;
    height: 120rpx;
    border-radius: $radius-circle;
    flex-shrink: 0;
    background-color: $color-border-light;
  }

  &__info {
    margin-left: $spacing-lg;
    flex: 1;
  }

  &__name {
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
  }

  &__id {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: $spacing-xs;
  }
}

.login-entry {
  display: flex;
  align-items: center;
  margin-top: $spacing-md;
  @include clickable;
}

.menu {
  margin-top: $spacing-md;

  .menu-item {
    display: flex;
    align-items: center;
    padding: $spacing-lg 0;
    @include hairline(bottom);
    @include clickable;

    &:last-child::after {
      display: none;
    }

    &__label {
      flex: 1;
      margin-left: $spacing-md;
      font-size: $font-size-md;
      color: $color-text-primary;
    }
  }
}
</style>
