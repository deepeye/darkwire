<template>
  <view class="login-page">
    <NavBar title="登录" />

    <view class="login-header">
      <image src="/static/images/logo.png" class="login-header__logo" mode="aspectFit" />
      <text class="login-header__title">欢迎使用</text>
    </view>

    <!-- WeChat login button -->
    <!-- #ifdef MP-WEIXIN || APP-PLUS -->
    <view class="login-methods">
      <u-button
        type="success"
        :loading="wechatLoading"
        @click="onWechatLogin"
      >
        微信一键登录
      </u-button>
    </view>
    <!-- #endif -->

    <!-- Phone login -->
    <view class="login-form">
      <u-form :model="form" :rules="rules" ref="formRef">
        <u-form-item label="手机号" prop="phone">
          <u-input v-model="form.phone" placeholder="请输入手机号" type="number" maxlength="11" />
        </u-form-item>
        <u-form-item label="验证码" prop="code">
          <view class="sms-row">
            <u-input v-model="form.code" placeholder="请输入验证码" type="number" maxlength="6" />
            <u-button
              size="small"
              :disabled="countdown > 0"
              @click="onRequestSms"
            >
              {{ countdown > 0 ? `${countdown}s` : '获取验证码' }}
            </u-button>
          </view>
        </u-form-item>
      </u-form>

      <u-button
        type="primary"
        :loading="phoneLoading"
        class="login-btn"
        @click="onPhoneLogin"
      >
        手机号登录
      </u-button>
    </view>

    <!-- Agreement -->
    <view class="agreement">
      <u-checkbox v-model="agreed" shape="circle" />
      <text class="agreement__text">
        我已阅读并同意
        <text class="agreement__link" @tap="openAgreement('terms')">《用户协议》</text>
        和
        <text class="agreement__link" @tap="openAgreement('privacy')">《隐私政策》</text>
      </text>
    </view>

    <SafeArea />
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import NavBar from '@/components/layout/NavBar.vue'
import SafeArea from '@/components/layout/SafeArea.vue'
import { useAuth } from '@/composables/useAuth'
import { useRouter } from '@/composables/useRouter'
import { isPhone } from '@/utils/validate'

const { silentLogin, phoneLogin, requestSmsCode } = useAuth()
const router = useRouter()

const formRef = ref()
const wechatLoading = ref(false)
const phoneLoading = ref(false)
const countdown = ref(0)
const agreed = ref(false)

const form = reactive({
  phone: '',
  code: '',
})

const rules = {
  phone: [{ required: true, message: '请输入手机号' }, { validator: (v: string) => isPhone(v), message: '手机号格式不正确' }],
  code: [{ required: true, message: '请输入验证码' }],
}

let countdownTimer: ReturnType<typeof setInterval> | null = null

async function onWechatLogin() {
  if (!agreed.value) {
    uni.showToast({ title: '请先同意用户协议', icon: 'none' })
    return
  }
  wechatLoading.value = true
  try {
    const success = await silentLogin()
    if (success) {
      uni.showToast({ title: '登录成功', icon: 'success' })
      router.back()
    }
  } catch {
    uni.showToast({ title: '微信登录失败', icon: 'none' })
  } finally {
    wechatLoading.value = false
  }
}

async function onPhoneLogin() {
  if (!agreed.value) {
    uni.showToast({ title: '请先同意用户协议', icon: 'none' })
    return
  }
  if (!isPhone(form.phone)) {
    uni.showToast({ title: '手机号格式不正确', icon: 'none' })
    return
  }
  if (!form.code) {
    uni.showToast({ title: '请输入验证码', icon: 'none' })
    return
  }

  phoneLoading.value = true
  try {
    await phoneLogin(form.phone, form.code)
    uni.showToast({ title: '登录成功', icon: 'success' })
    router.back()
  } catch {
    // error handled by request interceptor
  } finally {
    phoneLoading.value = false
  }
}

async function onRequestSms() {
  if (!isPhone(form.phone)) {
    uni.showToast({ title: '手机号格式不正确', icon: 'none' })
    return
  }

  try {
    await requestSmsCode(form.phone)
    uni.showToast({ title: '验证码已发送', icon: 'success' })
    startCountdown()
  } catch {
    // error handled by request interceptor
  }
}

function startCountdown() {
  countdown.value = 60
  countdownTimer = setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      clearInterval(countdownTimer!)
      countdownTimer = null
    }
  }, 1000)
}

function openAgreement(type: 'terms' | 'privacy') {
  router.push('/pages/webview/index', { url: type === 'terms' ? '/terms' : '/privacy' })
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  background-color: $color-bg-card;
}

.login-header {
  @include flex-center;
  @include flex-column;
  padding: 80rpx 0 60rpx;

  &__logo {
    width: 160rpx;
    height: 160rpx;
    margin-bottom: $spacing-lg;
  }

  &__title {
    font-size: $font-size-xxl;
    font-weight: $font-weight-bold;
    color: $color-text-primary;
  }
}

.login-methods {
  padding: 0 $spacing-xl;
  margin-bottom: $spacing-xl;
}

.login-form {
  padding: 0 $spacing-xl;
}

.sms-row {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}

.login-btn {
  margin-top: $spacing-xl;
}

.agreement {
  display: flex;
  align-items: flex-start;
  padding: $spacing-xl;
  margin-top: $spacing-lg;

  &__text {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-left: $spacing-sm;
    line-height: 1.6;
  }

  &__link {
    color: $color-primary;
  }
}
</style>
