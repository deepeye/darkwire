<template>
  <view class="page-container">
    <NavBar title="发布内容" />
    <view class="publish-form card">
      <u-form :model="form" label-width="80">
        <u-form-item label="标题" prop="title">
          <u-input v-model="form.title" placeholder="请输入标题" maxlength="50" />
        </u-form-item>
        <u-form-item label="内容" prop="body">
          <u-input v-model="form.body" placeholder="请输入内容" type="textarea" maxlength="2000" />
        </u-form-item>
        <u-form-item label="图片">
          <view class="image-picker">
            <view v-for="(img, i) in form.images" :key="i" class="image-picker__item">
              <image :src="img" mode="aspectFill" class="image-picker__img" @tap="previewImage(i)" />
              <view class="image-picker__remove" @tap="removeImage(i)">
                <u-icon name="close" size="14" color="#fff" />
              </view>
            </view>
            <view v-if="form.images.length < 9" class="image-picker__add" @tap="chooseImage">
              <u-icon name="plus" size="28" color="#c0c4cc" />
            </view>
          </view>
        </u-form-item>
      </u-form>
      <u-button type="primary" :loading="publishing" @click="onPublish">发布</u-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import { publishContent } from '@/api/content'
import { useRouter } from '@/composables/useRouter'

const router = useRouter()
const publishing = ref(false)

const form = reactive({
  title: '',
  body: '',
  images: [] as string[],
})

function chooseImage() {
  uni.chooseImage({
    count: 9 - form.images.length,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      form.images.push(...res.tempFilePaths)
    },
  })
}

function removeImage(index: number) {
  form.images.splice(index, 1)
}

function previewImage(index: number) {
  uni.previewImage({ urls: form.images, current: form.images[index] })
}

async function onPublish() {
  if (!form.title.trim()) {
    uni.showToast({ title: '请输入标题', icon: 'none' })
    return
  }
  if (!form.body.trim()) {
    uni.showToast({ title: '请输入内容', icon: 'none' })
    return
  }

  publishing.value = true
  try {
    await publishContent({
      title: form.title,
      body: form.body,
      type: 'article',
      images: form.images,
    })
    uni.showToast({ title: '发布成功', icon: 'success' })
    router.back()
  } catch {
    // handled
  } finally {
    publishing.value = false
  }
}
</script>

<style lang="scss" scoped>
.image-picker {
  display: flex;
  gap: $spacing-sm;
  flex-wrap: wrap;

  &__item { position: relative; width: 200rpx; height: 200rpx; }
  &__img { width: 100%; height: 100%; border-radius: $radius-sm; }
  &__remove {
    position: absolute; top: -10rpx; right: -10rpx;
    width: 40rpx; height: 40rpx; border-radius: $radius-circle;
    background: rgba(0,0,0,0.5); @include flex-center;
  }
  &__add {
    width: 200rpx; height: 200rpx; border: 1rpx solid $color-border;
    border-radius: $radius-sm; @include flex-center;
  }
}
</style>