<template>
  <view class="page-container">
    <NavBar title="个人资料" />
    <view class="profile-form card">
      <u-form :model="form" label-width="80">
        <u-form-item label="昵称">
          <u-input v-model="form.nickname" placeholder="请输入昵称" />
        </u-form-item>
        <u-form-item label="头像">
          <view class="avatar-row" @tap="chooseAvatar">
            <image :src="form.avatar || '/static/images/default-avatar.png'" class="avatar-row__img" mode="aspectFill" />
            <u-icon name="camera-fill" size="24" color="#909399" />
          </view>
        </u-form-item>
        <u-form-item label="性别">
          <u-radio-group v-model="form.gender">
            <u-radio :name="1" label="男" />
            <u-radio :name="2" label="女" />
            <u-radio :name="0" label="保密" />
          </u-radio-group>
        </u-form-item>
        <u-form-item label="签名">
          <u-input v-model="form.signature" placeholder="写点什么吧..." type="textarea" maxlength="100" />
        </u-form-item>
      </u-form>
      <u-button type="primary" @click="onSave" :loading="saving">保存</u-button>
    </view>
  </view>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import { useAuth } from '@/composables/useAuth'
import { updateUserProfile } from '@/api/user'

const { userInfo } = useAuth()
const saving = ref(false)

const form = reactive({
  nickname: userInfo.value?.nickname ?? '',
  avatar: userInfo.value?.avatar ?? '',
  gender: userInfo.value?.gender ?? 0,
  signature: userInfo.value?.signature ?? '',
})

function chooseAvatar() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      form.avatar = res.tempFilePaths[0]
    },
  })
}

async function onSave() {
  saving.value = true
  try {
    const result = await updateUserProfile({
      nickname: form.nickname,
      avatar: form.avatar,
      gender: form.gender,
      signature: form.signature,
    })
    uni.showToast({ title: '保存成功', icon: 'success' })
  } catch {
    // handled by interceptor
  } finally {
    saving.value = false
  }
}
</script>

<style lang="scss" scoped>
.avatar-row {
  display: flex;
  align-items: center;
  gap: $spacing-md;

  &__img {
    width: 80rpx;
    height: 80rpx;
    border-radius: $radius-circle;
  }
}
</style>