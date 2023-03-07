<template>
  <!--#ifdef MP-WEIXIN -->
  <view class="official">
    <view class="official-cont">
      <view class="official-close" name="officialClose" @click="closeTip">
        <image
          class="icon-close-white"
          src="https://fscdn.zto.com/fs41/M0B/A3/68/CgRReWP1xEuANJxAAAADghCeS2c883.png"
          mode="widthFix"
        ></image>
      </view>
      <view class="official-text" name="officialText">
        {{ contentText }}
      </view>
      <view class="official-focus" @click="goOfficial">
        立即关注
      </view>
    </view>
  </view>
  <!--#endif -->
</template>

<script>
export default {
  name: 'official-accounts-gray',
  props: {
    contentText: {
      type: String,
      default: '关注快递管家公众号，实时接收物流消息'
    },
    btnBackground: {
      type: String
    }
  },
  data() {
    return {}
  },
  computed: {
    animation() {
      const focusAnimation = uni.getStorageSync('focusAnimation')
      if (focusAnimation) {
        return false
      }
      uni.setStorageSync('focusAnimation', 1)
      return true
    }
  },

  created() {
    // 曝光大数据统计
  },
  methods: {
    goOfficial() {
      this.$emit('goOfficial')
    },
    closeTip() {
      this.$emit('closeTip')
    }
  }
}
</script>

<style lang="scss" scoped>
.official {
  position: relative;
  width: 710rpx;
  height: 72rpx;
  box-sizing: border-box;
  margin: 0 auto;
  background: rgba(0, 0, 0, 0.7);
  border-radius: 35rpx;

  &-cont {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    padding: 0 0 0 20rpx;
    box-sizing: border-box;
  }

  &-close {
    margin-right: 20rpx;
    width: 32rpx;
    height: 32rpx;
    .icon-close-white {
      width: 36rpx;
      height: 36rpx;
      color: #ffffff;
    }
  }

  &-text {
    height: 100%;
    line-height: 72rpx;
    font-weight: 400;
    flex: 1;
    color: #ffffff;
    font-size: 24rpx;
  }

  &-focus {
    width: 156rpx;
    height: 48rpx;
    line-height: 48rpx;
    background: #0659ee;
    border-radius: 24rpx;
    font-size: 24rpx;
    color: #ffffff;
    text-align: center;
    margin-right: 12rpx;
  }
}

@keyframes scaleRotate {
  0% {
    transform: scale(1);
  }

  10% {
    transform: scale(1.3);
  }

  20% {
    transform: scale(1);
  }

  30% {
    transform: rotate(-7deg);
  }

  40% {
    transform: rotate(0deg);
  }

  50% {
    transform: rotate(7deg);
  }

  100% {
    transform: rotate(0deg);
  }

  70% {
    transform: rotate(-4deg);
  }

  80% {
    transform: rotate(0deg);
  }

  90% {
    transform: rotate(4deg);
  }

  100% {
    transform: rotate(0deg);
  }
}
</style>
