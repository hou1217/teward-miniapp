<template>
  <view v-if="loginStauts === false" class="login-hint" :class="isNotXuanFu ? 'login-hint-noxuan' : ''">
    <view class="login-hint-title">随用随充，实时到账</view>
    <view class="login-hint-btn" @tap="toLogin">立即登录</view>
  </view>
</template>
<script>
export default {
  props: {
    loginStauts: {
      type: Boolean,
      default: null
    },
    pro: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  computed: {
    isNotXuanFu() {
      return this.pro === 'buySheet'
    }
  },
  methods: {
    // 跳转登录页面
    toLogin() {
      uni.navigateTo({
        url: '/pages/authorization/authorization'
      })
    }
  }
}
</script>
<style scoped lang="scss">
.login-hint {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 710rpx;
  height: 70rpx;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 35px;
  line-height: 70rpx;
  box-sizing: border-box;
  font-size: 26rpx;
  color: #fff;
  position: fixed;
  left: 20rpx;
  bottom: calc(148rpx + env(safe-area-inset-bottom));
  z-index: 999;
  &.login-hint-noxuan {
    bottom: calc(80rpx + env(safe-area-inset-bottom));
  }
  .login-hint-title {
    margin-left: 40rpx;
  }
  .login-hint-btn {
    width: 164rpx;
    height: 60rpx;
    text-align: center;
    background: linear-gradient(136deg, #0683ff 0%, #0659ee 100%, #000000 100%);
    border-radius: 30px;
    color: #fff;
    line-height: 60rpx;
    margin-right: 10rpx;
  }
}
</style>
