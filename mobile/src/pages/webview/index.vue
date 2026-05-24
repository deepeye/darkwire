<template>
  <view class="page-container">
    <NavBar :title="title" />
    <web-view :src="url" />
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import { useRoute } from '@/composables/useRouter'

const ALLOWED_DOMAINS = ['example.com', 'staging-api.example.com', 'cdn.example.com']

function isUrlAllowed(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl)
    if (!['https:', 'http:'].includes(parsed.protocol)) return false
    return ALLOWED_DOMAINS.some((d) => parsed.hostname === d || parsed.hostname.endsWith(`.${d}`))
  } catch {
    return false
  }
}

const { getQuery } = useRoute()
const query = getQuery<{ url: string; title?: string }>()

const decodedUrl = decodeURIComponent(query.url ?? '')
const url = ref(isUrlAllowed(decodedUrl) ? decodedUrl : '')
const title = ref(query.title ?? '详情')
</script>