<template>
  <view>
    <view
      v-if="isShow"
      class="popup-mask"
      :class="[animateFlag ? 'fade-in' : 'fade-out']"
      :style="[zIndex ? { zIndex: zIndex - 1 } : null, bottom ? { bottom: bottom + 'px' } : null]"
      catchtouchmove="true"
      @tap="handleClickMask"
      @touchmove.stop.prevent
    ></view>
    <view
      v-if="isShow"
      class="popup-container"
      :class="[animateFlag ? 'slide-up' : 'slide-down']"
      :style="[
        zIndex ? { zIndex: zIndex } : null,
        bottom ? { bottom: bottom + 'px' } : null,
        { background: bgColor },
        height !== null && height !== undefined && height !== '' ? { height: height } : null,
        isSafeArea ? { paddingBottom: 'env(safe-area-inset-bottom)' } : null
      ]"
      catchtouchmove="true"
      @touchmove.stop.prevent
    >
      <view
        class="popup-title"
        :class="{ 'popup-title-mh': isMh, 'popup-title-bl': hasTitleLine, 'no-header': noHeader }"
      >
        <view v-if="title" class="title">{{ title }}</view>
        <slot v-else name="title"></slot>
        <view v-if="showClose" class="btn-close-wrap" @tap="handleClickClose">
          <image
            src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
            class="btn-close-wrap-close"
          ></image>
        </view>
      </view>
      <view class="popup-content">
        <slot name="content"></slot>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    title: {
      type: String,
      default: ''
    },
    bottom: {
      type: Number,
      default: 0
    },
    zIndex: {
      type: Number,
      default: 0
    },
    bgColor: {
      type: String,
      default: '#ffffff'
    },
    showClose: {
      type: Boolean,
      default: true
    },
    isMh: {
      type: Boolean,
      default: false
    },
    hasTitleLine: {
      type: Boolean,
      default: false
    },
    isSafeArea: {
      type: Boolean,
      default: true
    },
    maskClick: {
      type: Boolean,
      default: true
    },
    noHeader: {
      type: Boolean,
      default: false
    },
    height: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      isShow: false,
      animateFlag: false,
      timer: null
    }
  },
  methods: {
    open() {
      this.isShow = true
      setTimeout(() => {
        this.animateFlag = true
      }, 20)
      this.$emit('open')
    },
    close() {
      this.animateFlag = false
      if (this.timer) {
        clearTimeout(this.timer)
      }
      console.log('send-pop close======')
      this.timer = setTimeout(() => {
        this.isShow = false
        this.$emit('close')
      }, 200)
    },
    handleClickMask() {
      console.log('handleClickMask============')
      if (!this.maskClick) return
      this.close()
    },
    handleClickClose() {
      console.log('handleClickClose============')
      this.close()
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.fade-in {
  // animation: fade-in 0.2s linear;
  opacity: 1;
}

.fade-out {
  // animation: fade-out 0.2s linear;
  opacity: 0;
}

@keyframes fade-in {
  0% {
    opacity: 0;
  }

  100% {
    opacity: 1;
  }
}

@keyframes fade-out {
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
}

@keyframes slide-up {
  0% {
    transform: translateY(100%);
  }

  100% {
    transform: translateY(0);
  }
}

@keyframes slide-down {
  0% {
    transform: translateY(0);
  }

  100% {
    transform: translateY(100%);
  }
}

.popup-mask {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: $--mask-background-color;
  z-index: 99;
}

.popup-container {
  background: #fff;
  z-index: 100;
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  border-top-left-radius: $--popup-border-radius;
  border-top-right-radius: $--popup-border-radius;
  transform: translateY(100%);
  transition: transform 0.2s linear;

  &.slide-up {
    transform: translateY(0);
  }

  &.slide-down {
    transform: translateY(100%);
  }

  .popup-title {
    height: 80rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    position: relative;
    &.popup-title-mh {
      height: 92rpx;
    }
    &.popup-title-bl {
      border-bottom: 1rpx solid #e4e7ed;
    }
    &.no-header {
      height: 0;
    }
    .title {
      display: flex;
      justify-content: center;
      align-items: center;
      font-weight: bold;
      font-size: 32rpx;
      color: #333;

      .icon {
        margin-left: 10rpx;
      }
    }

    .btn-close-wrap {
      box-sizing: border-box;
      width: 80rpx;
      height: 80rpx;
      position: absolute;
      right: 0;
      top: 0;
      display: flex;
      align-items: center;
      justify-content: center;

      .btn-close-wrap-close {
        width: 28rpx;
        height: 28rpx;
      }
    }
  }
}
</style>
