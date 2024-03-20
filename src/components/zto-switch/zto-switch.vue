<template>
  <view
    class="zto-switch"
    :class="[checked ? 'checked' : '', isDisabled ? 'disabled' : '', size === 'small' ? 'zto-switch-small' : '']"
    @tap.stop="handleClick"
  >
    <view class="dot">
      <view class="dot-t"></view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    size: {
      type: String,
      default: ''
    },
    checked: {
      type: Boolean,
      default: false
    },
    isDisabled: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    handleClick() {
      if (this.isDisabled) return
      this.$emit('change', !this.checked)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.zto-switch {
  width: 80rpx;
  height: 48rpx;
  position: relative;
  border: 2rpx solid #d8d8d8;
  border-radius: 31rpx;
  transition: background 0.3s ease-in-out;
  background: #d8d8d8;
  box-sizing: border-box;

  .dot {
    position: absolute;
    left: 4rpx;
    top: 2rpx;
    width: 40rpx;
    height: 40rpx;
    background: #fff;
    box-shadow: 0 5rpx 3rpx 0 rgba(0, 0, 0, 0.1), 0 1rpx 0 0 rgba(98, 98, 98, 0.12), 0 4rpx 13rpx 0 rgba(0, 0, 0, 0.18);
    transition: left 0.3s ease-in-out;
    border-radius: 50%;

    display: flex;
    align-items: center;
    justify-content: center;
    .dot-t {
      width: 15rpx;
      height: 12rpx;
      opacity: 1;
      background-image: url('https://fscdn.zto.com/fs41/M08/E2/09/CgRRbWTOJbaAKYOHAAABRCw0BYs882.png');
      margin: 0 auto;
      background-size: 100%;
      background-repeat: no-repeat;
      transition: opacity 0.3s ease-in-out;
      opacity: 0;
    }
  }

  &.checked {
    border-color: $--color-primary;
    background: $--color-primary;

    .dot {
      left: 30rpx;
      background: #fff;
      box-shadow: 0 4px 1px 0 rgba(0, 0, 0, 0.1), 0 1px 1px 0 rgba(0, 0, 0, 0.16), 0 4px 11px 0 rgba(0, 0, 0, 0.15);
      .dot-t {
        // width: 15rpx;
        // height: 12rpx;
        opacity: 1 !important;
        // background-image: url('https://fscdn.zto.com/fs41/M08/E2/09/CgRRbWTOJbaAKYOHAAABRCw0BYs882.png');
        // margin: 0 auto;
        // background-size: 100%;
        // background-repeat: no-repeat;
      }
    }
  }

  &.disabled {
    opacity: 0.5;
  }
}
</style>
