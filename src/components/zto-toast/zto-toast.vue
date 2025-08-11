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
  mounted() {
    console.error('生成toast', this.$el)
  },
  methods: {
    clearTimer() {
      if (this.timer) {
        clearTimeout(this.timer)
      }
    },
    show(message, type = 'info', duration = 2000) {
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
  top: 40%;
  left: 50%;
  transform: translateX(-50%);
  padding: 20rpx 40rpx;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  z-index: 9999;
}
.toast-icon {
  width: 40rpx;
  height: 40rpx;
  margin-right: 16rpx;
}
</style>
