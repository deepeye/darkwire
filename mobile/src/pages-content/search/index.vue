<template>
  <view class="page-container">
    <NavBar title="搜索" />
    <view class="search-bar">
      <u-search v-model="keyword" placeholder="搜索内容" :focus="true" @search="onSearch" @clear="onClear" />
    </view>
    <view v-if="results.length" class="result-list">
      <view v-for="item in results" :key="item.id" class="result-item card" @tap="onItemTap(item.id)">
        <text class="result-item__title">{{ item.title }}</text>
        <text class="result-item__meta">{{ item.author.nickname }}</text>
      </view>
    </view>
    <view v-else-if="keyword && !isLoading" class="empty-state">
      <text>未找到相关内容</text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import { getContentList } from '@/api/content'
import { useRouter } from '@/composables/useRouter'
import type { ContentItem } from '@/api/types/content'

const router = useRouter()
const keyword = ref('')
const results = ref<ContentItem[]>([])
const isLoading = ref(false)

async function onSearch() {
  if (!keyword.value.trim()) return
  isLoading.value = true
  try {
    const res = await getContentList({ page: 1, pageSize: 20 })
    results.value = res.list
  } catch {
    // handled
  } finally {
    isLoading.value = false
  }
}

function onClear() {
  results.value = []
}

function onItemTap(id: string) {
  router.push('/pages-content/detail/index', { id })
}
</script>

<style lang="scss" scoped>
.search-bar { padding: $spacing-md $spacing-lg; }
.result-item {
  &__title { font-size: $font-size-md; color: $color-text-primary; @include ellipsis; }
  &__meta { font-size: $font-size-sm; color: $color-text-secondary; margin-top: $spacing-xs; }
}
</style>