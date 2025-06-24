<template>
  <!--#ifdef MP-WEIXIN -->
  <view class="official">
    <view class="official-cont">
      <view class="official-close" name="officialClose" @click="closeTip">
        <image
          class="icon-close-white"
          src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/cdd518d0aab846d7b87d18451465b774.png"
          mode=""
        ></image>
      </view>
      <view class="official-text" name="officialText">
        {{ contentText }}
      </view>
      <view class="official-focus" @click="goOfficial">
        <image
          class="focus-img"
          src="https://fscdn.zto.com/fs21/M01/C1/D7/CgRRhWORuUOAJ97uAABGoHHyyug120.png"
          mode=""
        ></image>
      </view>
    </view>
  </view>
  <!--#endif -->
</template>

<script>
export default {
  name: 'official-accounts',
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
  height: 70rpx;
  box-sizing: border-box;
  margin: 0 auto;
  background: linear-gradient(90deg, #fef4e3 0%, #ffe3cd 100%);
  border-radius: 35rpx;
  border: 2rpx solid #ffffff;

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
      width: 32rpx;
      height: 32rpx;
    }
  }

  &-text {
    height: 100%;
    line-height: 70rpx;
    font-weight: 400;
    flex: 1;
    color: #333333;
    font-size: 26rpx;
  }

  &-focus {
    width: 126rpx;
    height: 60rpx;

    .focus-img {
      width: 100%;
      height: 100%;
    }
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
