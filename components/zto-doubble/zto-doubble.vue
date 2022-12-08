<template>
  <view class="join-my"
        v-if="isWitch"
        :style="{top : from === 'home'? `${titleBarInfo.totalBarHeight+10}rpx` : '10rpx'}">
    <view class="arrow"></view>
    <image src="https://fscdn.zto.com/fs21/M02/C5/5D/CgRRhWORztuAKvuGAAAHZQrRmvI757.png"
           class="join-icon"></image>
    <view class="join-my-text">添加到“我的小程序”</view>
    <view class="join-close"
          @click="close"></view>
  </view>
</template>
<script>
export default {
  name: 'popup',
  props: {
    from: {
      type: String,
      default: 'home'
    },
    titleBarInfo: {
      type: Object,
      default() {
        return {}
      }
    },
    isWitch: {
      type: Boolean,
      default: false
    }
  },
  computed: {
  },
  methods: {
    close() {
      this.$emit('close')
      this.setHintStorage()
    },
    // 储存月份开关
    setHintStorage() {
      // const thisTime = new Date().getTime()
      // const hintTimeStorage = uni.getStorageSync('join_my_hint_time')
      // if (!hintTimeStorage || hintTimeStorage && thisTime > hintTimeStorage) {
      //   uni.setStorageSync('join_my_hint_time', this.getThisMonthLastDay())
      // }
    },
    // 获取当月最后一天
    getThisMonthLastDay() {
      const inDate = new Date()
      const year = inDate.getFullYear()
      const month = inDate.getMonth()
      const endTime = new Date(year, month + 1, 1).getTime() - 1
      return endTime
    }
  }
}
</script>

<style scoped lang="scss">
.join-my {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50rpx;
  padding: 0 20rpx;
  box-sizing: border-box;
  background: rgba(0, 0, 0, 0.75);
  border-radius: 60rpx;
  position: fixed;
  right: 40rpx;
  top: 0rpx;
  z-index: 100;

  .arrow {
    width: 0;
    height: 0;
    border: 10rpx solid transparent;
    border-bottom-color: rgba(0, 0, 0, 0.75);
    position: absolute;
    top: -18rpx;
    right: 82rpx;
  }

  .join-my-text {
    font-size: 22rpx;
    color: #fff;
    margin: 0 10rpx;
    line-height: 50rpx;
  }

  .join-icon {
    width: 24rpx;
    height: 24rpx;
  }

  .join-close {
    width: 24rpx;
    height: 24rpx;
    background: url("https://fscdn.zto.com/fs21/M01/C5/5A/CgRRhWORzr-ADVRcAAACBcIKhHY573.png")
      no-repeat center;
    background-size: 100% 100%;
  }
}
</style>
