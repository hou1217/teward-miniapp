<template>
  <view v-if="isShow" class="zto-context-toast">
    <text class="tip">{{ toastInfo.message }}</text>
  </view>
</template>

<script>
export default {
  name: 'Toast',
  data() {
    return {
      isShow: false,
      toastInfo: {
        message: '',
        duration: 2000
      }
    }
  },
  methods: {
    /** *
     * message: 提示文案
     * duration: 展示时间
     */
    open(data) {
      this.isShow = true
      let obj = { duration: 2000, message: '' }
      const isString = typeof data === 'string'
      console.log('isString', isString)
      console.log('data', data)
      if (isString) {
        obj.message = data
      } else {
        obj = { ...obj, ...data }
      }
      console.log('obj', obj)
      this.toastInfo = obj
      setTimeout(() => {
        this.isShow = false
      }, obj.duration)
    }
  }
}
</script>

<style lang="scss" scoped>
.zto-context-toast {
  position: fixed;
  bottom: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: rgba(0, 0, 0, 0.7);
  padding: 20rpx;
  border-radius: 10rpx;
  width: auto;
  max-width: 60%;
  text-align: center;
  z-index: 999;
  .tip {
    font-size: 24rpx;
    line-height: 28rpx;
    color: #ffffff;
  }
}
</style>
