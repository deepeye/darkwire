<template>
  <image
    :src="currentSrc"
    :mode="mode"
    :lazy-load="lazyLoad"
    :class="['lazy-image', { 'lazy-image--loading': !loaded }]"
    @load="onLoad"
    @error="onError"
  />
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  mode?: string
  lazyLoad?: boolean
  placeholder?: string
}>(), {
  mode: 'aspectFill',
  lazyLoad: true,
  placeholder: '',
})

const emit = defineEmits<{
  load: []
  error: [err: Error]
}>()

const loaded = ref(false)
const currentSrc = ref(props.placeholder || props.src)

function onLoad() {
  loaded.value = true
  if (currentSrc.value !== props.src) {
    currentSrc.value = props.src
  }
  emit('load')
}

function onError() {
  const err = new Error(`Image load failed: ${props.src}`)
  emit('error', err)
}
</script>

<style lang="scss" scoped>
.lazy-image {
  width: 100%;
  height: 100%;
  transition: opacity $duration-normal $ease-out;

  &--loading {
    opacity: 0.6;
  }
}
</style>
