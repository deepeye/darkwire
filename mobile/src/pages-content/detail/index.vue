<template>
  <view class="page-container">
    <NavBar title="内容详情" />
    <view v-if="isLoading" class="detail-skeleton">
      <Skeleton :rows="8" />
    </view>
    <view v-else-if="detail" class="detail card">
      <text class="detail__title">{{ detail.title }}</text>
      <view class="detail__author">
        <image :src="detail.author.avatar" class="detail__author-avatar" mode="aspectFill" />
        <text class="detail__author-name">{{ detail.author.nickname }}</text>
        <text class="detail__date">{{ formatDate(detail.createdAt) }}</text>
      </view>
      <view class="detail__body">
        <rich-text :nodes="detail.body" />
      </view>
      <view v-if="detail.images.length" class="detail__images">
        <image v-for="(img, i) in detail.images" :key="i" :src="img" mode="widthFix" class="detail__image" />
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import NavBar from '@/components/layout/NavBar.vue'
import Skeleton from '@/components/base/Skeleton.vue'
import { getContentDetail } from '@/api/content'
import { formatDate } from '@/utils/format'
import type { ContentDetail } from '@/api/types/content'

const detail = ref<ContentDetail | null>(null)
const isLoading = ref(true)

onLoad((options) => {
  const id = options?.id ?? ''
  if (id) loadDetail(id)
})

async function loadDetail(id: string) {
  isLoading.value = true
  try {
    detail.value = await getContentDetail(id)
  } catch {
    // handled by interceptor
  } finally {
    isLoading.value = false
  }
}
</script>

<style lang="scss" scoped>
.detail {
  &__title {
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $color-text-primary;
    line-height: 1.4;
  }

  &__author {
    display: flex;
    align-items: center;
    margin-top: $spacing-md;
  }

  &__author-avatar {
    width: 64rpx;
    height: 64rpx;
    border-radius: $radius-circle;
  }

  &__author-name {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-left: $spacing-sm;
  }

  &__date {
    font-size: $font-size-xs;
    color: $color-text-placeholder;
    margin-left: $spacing-md;
  }

  &__body {
    margin-top: $spacing-lg;
    font-size: $font-size-md;
    line-height: $line-height-relaxed;
    color: $color-text-regular;
  }

  &__images {
    margin-top: $spacing-lg;
  }

  &__image {
    width: 100%;
    margin-bottom: $spacing-sm;
  }
}
</style>