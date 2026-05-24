<template>
  <view class="safe-area" :style="{ paddingBottom: bottomSafe + 'px' }">
    <slot />
  </view>
</template>

<script setup lang="ts">
import { getSafeAreaInsets } from '@/utils/platform'

const insets = getSafeAreaInsets()
const bottomSafe = insets.bottom
</script>

<style lang="scss" scoped>
.safe-area {
  width: 100%;
}
</style>
