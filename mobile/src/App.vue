<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { useUserStore } from '@/stores/modules/user'
import { useAppStore } from '@/stores/modules/app'

onLaunch(() => {
  const appStore = useAppStore()
  const userStore = useUserStore()

  appStore.initSystemInfo()
  appStore.initNetwork()
  appStore.restoreState()
  userStore.restoreSession()
})

onShow(() => {
  // App returned to foreground
})

onHide(() => {
  // App went to background - persist sensitive state
})
</script>

<style lang="scss">
@import './styles/common.scss';
</style>
