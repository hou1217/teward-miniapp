<template>
  <view v-if="visible" class="custom-toast" :class="type">
    <image v-if="icon" :src="icon" class="toast-icon" />
    <text class="toast-text">{{ message }}</text>
  </view>
</template>
<script>
export default {
  name: 'ztoToast',
  props: {},
  data() {
    return {
      type: '',
      icon: '',
      visible: false,
      message: '',
      timer: null
    }
  },
  beforeDestroy() {
    this.clearTimer() // 组件销毁前清除定时器
  },
  mounted() {},
  methods: {
    clearTimer() {
      if (this.timer) {
        clearTimeout(this.timer)
      }
    },
    open(message, duration = 2000, type = 'info') {
      this.message = message
      this.type = type
      this.visible = true
      this.timer = setTimeout(() => {
        this.visible = false
        this.message = ''
        this.type = ''
      }, duration)
    }
  }
}
</script>
<style lang="scss" scoped>
.custom-toast {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 22rpx 30rpx;
  background: rgba(0, 0, 0, 0.7);
  color: #ffffff;
  border-radius: 12rpx;
  display: flex;
  align-items: center;
  z-index: 9999;
}
.toast-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 16rpx;
}
.toast-text {
  font-size: 20rpx;
  line-height: 32rpx;
}
</style>
