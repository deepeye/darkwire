<template>
  <view class="page-container">
    <!-- Custom NavBar -->
    <NavBar title="首页" :show-back="false" background-color="#ffffff">
      <template #right>
        <u-icon name="search" :size="22" color="#303133" @click="onSearch" />
      </template>
    </NavBar>

    <!-- Pull-to-refresh wrapper -->
    <scroll-view
      scroll-y
      class="page-scroll"
      refresher-enabled
      :refresher-triggered="isRefreshing"
      @refresherrefresh="onRefresh"
      @scrolltolower="onLoadMore"
    >
      <!-- Skeleton -->
      <Skeleton v-if="isLoading && contentList.length === 0" :rows="5" />

      <!-- Content list -->
      <view v-else class="content-list">
        <view
          v-for="item in contentList"
          :key="item.id"
          class="content-item card"
          @tap="onItemTap(item.id)"
        >
          <image
            v-if="item.cover"
            :src="item.cover"
            mode="aspectFill"
            class="content-item__cover"
          />
          <view class="content-item__info">
            <text class="content-item__title">{{ item.title }}</text>
            <view class="content-item__meta">
              <text class="content-item__author">{{ item.author.nickname }}</text>
              <text class="content-item__stats">
                {{ formatNumber(item.stats.views) }}浏览
              </text>
            </view>
          </view>
        </view>

        <!-- Load more -->
        <view class="load-more">
          <text v-if="isLoadingMore" class="load-more__text">加载中...</text>
          <text v-else-if="!hasMore" class="load-more__text">没有更多了</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { onPullDownRefresh, onReachBottom } from '@dcloudio/uni-app'
import NavBar from '@/components/layout/NavBar.vue'
import Skeleton from '@/components/base/Skeleton.vue'
import { getContentList } from '@/api/content'
import { formatNumber } from '@/utils/format'
import { useRouter } from '@/composables/useRouter'
import type { ContentItem } from '@/api/types/content'

const router = useRouter()

const contentList = ref<ContentItem[]>([])
const isLoading = ref(false)
const isLoadingMore = ref(false)
const isRefreshing = ref(false)
const hasMore = ref(true)
const page = ref(1)
const pageSize = 10

async function loadData(isRefresh = false) {
  if (isRefresh) {
    page.value = 1
    hasMore.value = true
  }

  if (isLoading.value || isLoadingMore.value) return

  if (page.value === 1) {
    isLoading.value = true
  } else {
    isLoadingMore.value = true
  }

  try {
    const result = await getContentList({
      page: page.value,
      pageSize,
    })
    if (isRefresh || page.value === 1) {
      contentList.value = result.list
    } else {
      contentList.value.push(...result.list)
    }
    hasMore.value = result.hasMore
    if (result.hasMore) {
      page.value++
    }
  } catch {
    // error handled by request interceptor
  } finally {
    isLoading.value = false
    isLoadingMore.value = false
    isRefreshing.value = false
  }
}

async function onRefresh() {
  isRefreshing.value = true
  await loadData(true)
  uni.stopPullDownRefresh()
}

function onLoadMore() {
  if (hasMore.value && !isLoadingMore.value) {
    loadData()
  }
}

function onItemTap(id: string) {
  router.push('/pages-content/detail/index', { id })
}

function onSearch() {
  router.push('/pages-content/search/index')
}

onMounted(() => {
  loadData()
})

onPullDownRefresh(() => {
  onRefresh()
})

onReachBottom(() => {
  onLoadMore()
})
</script>

<style lang="scss" scoped>
.page-scroll {
  height: calc(100vh - var(--window-top));
}

.content-list {
  padding-bottom: $spacing-lg;
}

.content-item {
  display: flex;
  padding: $spacing-lg;
  margin-bottom: $spacing-sm;

  &__cover {
    width: 200rpx;
    height: 150rpx;
    border-radius: $radius-sm;
    flex-shrink: 0;
  }

  &__info {
    flex: 1;
    margin-left: $spacing-md;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  &__title {
    font-size: $font-size-md;
    font-weight: $font-weight-medium;
    color: $color-text-primary;
    @include ellipsis(2);
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__author {
    font-size: $font-size-sm;
    color: $color-text-secondary;
  }

  &__stats {
    font-size: $font-size-xs;
    color: $color-text-placeholder;
  }
}

.load-more {
  @include flex-center;
  padding: $spacing-lg 0;

  &__text {
    font-size: $font-size-sm;
    color: $color-text-placeholder;
  }
}
</style>
