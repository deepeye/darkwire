<template>
  <view class="skeleton">
    <view
      v-for="i in rows"
      :key="i"
      class="skeleton__row"
      :style="{
        width: i === rows ? '60%' : '100%',
        height: rowHeight + 'rpx',
        animationDelay: i * 100 + 'ms',
      }"
    />
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  rows?: number
  rowHeight?: number
}>(), {
  rows: 3,
  rowHeight: 32,
})
</script>

<style lang="scss" scoped>
.skeleton {
  padding: $spacing-lg;

  &__row {
    background: linear-gradient(
      90deg,
      $color-border-light 25%,
      $color-bg-page 50%,
      $color-border-light 75%
    );
    background-size: 400% 100%;
    border-radius: $radius-sm;
    margin-bottom: $spacing-sm;
    animation: skeleton-shimmer 1.5s infinite ease-in-out;
  }
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0 50%;
  }
}
</style>
