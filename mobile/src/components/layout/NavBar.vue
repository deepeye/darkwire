<template>
  <view class="navbar" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="navbar__inner" :style="{ height: navBarHeight + 'px' }">
      <!-- Left slot (back button by default) -->
      <view class="navbar__left" @tap="handleBack">
        <slot name="left">
          <view v-if="showBack" class="navbar__back">
            <u-icon name="arrow-left" :size="20" :color="iconColor" />
          </view>
        </slot>
      </view>

      <!-- Title -->
      <view class="navbar__title">
        <slot name="title">
          <text class="navbar__title-text" :style="{ color: titleColor }">{{ title }}</text>
        </slot>
      </view>

      <!-- Right slot -->
      <view class="navbar__right">
        <slot name="right" />
      </view>
    </view>
  </view>
  <!-- Placeholder to prevent content from being covered -->
  <view :style="{ height: (statusBarHeight + navBarHeight) + 'px' }" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAppStore } from '@/stores/modules/app'

const props = withDefaults(defineProps<{
  title?: string
  showBack?: boolean
  backgroundColor?: string
  titleColor?: string
  iconColor?: string
}>(), {
  title: '',
  showBack: true,
  backgroundColor: '#ffffff',
  titleColor: '#303133',
  iconColor: '#303133',
})

const emit = defineEmits<{
  back: []
}>()

const appStore = useAppStore()
const statusBarHeight = computed(() => appStore.statusBarHeight || uni.getSystemInfoSync().statusBarHeight || 0)
const navBarHeight = ref(44)

function handleBack() {
  emit('back')
  const pages = getCurrentPages()
  if (pages.length > 1) {
    uni.navigateBack({})
  } else {
    uni.reLaunch({ url: '/pages/index/index' })
  }
}
</script>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: $z-index-fixed;
  background-color: v-bind(backgroundColor);

  &__inner {
    display: flex;
    align-items: center;
    padding: 0 $spacing-md;
  }

  &__left {
    width: 80rpx;
    flex-shrink: 0;
  }

  &__back {
    @include flex-center;
    width: 64rpx;
    height: 64rpx;
  }

  &__title {
    flex: 1;
    @include flex-center;
    overflow: hidden;
  }

  &__title-text {
    font-size: $font-size-lg;
    font-weight: $font-weight-semibold;
    @include ellipsis;
  }

  &__right {
    width: 80rpx;
    flex-shrink: 0;
    @include flex-center;
  }
}
</style>
