<template>
  <view
    class="zto-radio"
    :class="{ checked: checked, disabled: disabled, 'no-border': checkedNoBorder }"
    :style="[
      size == 'small'
        ? { width: '22rpx', height: '22rpx', borderRadius: '22rpx' }
        : size == 'middle'
        ? { width: '32rpx', height: '32rpx', borderRadius: '16rpx' }
        : null,
      primaryColorBorder ? { borderColor: '#0279FF' } : null,
      defaultBdColor ? { borderColor: defaultBdColor } : null,
      defaultBgColor && !checked ? { backgroundColor: defaultBgColor } : null
    ]"
    @tap="handleClick"
  >
    <image
      v-if="checked"
      class="right-white"
      src="https://fscdn.zto.com/fs41/M01/4B/A8/CgRReWTLFyOARJowAAADN3udAQ4982.png"
      mode="aspectFit"
    />
    <image
      v-if="!checked && isShowGrayHook"
      class="right-gray"
      src="https://fscdn.zto.com/fs41/M0A/4B/A8/CgRReWTLFzGAftm2AAACrD-FEeg941.png"
      mode="aspectFit"
    />
  </view>
</template>

<script>
export default {
  props: {
    size: {
      type: String,
      default: 'normal'
    },
    checked: {
      type: Boolean,
      default: false
    },
    primaryColorBorder: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: false
    },
    checkedNoBorder: {
      type: Boolean,
      default: false
    },
    isShowGrayHook: {
      type: Boolean,
      default: false
    },
    // eslint-disable-next-line
    defaultBgColor: {
      type: String
    },
    // eslint-disable-next-line
    defaultBdColor: {
      type: String
    }
  },
  watch: {
    checked(val) {
      // console.log('----val:', val)
    }
  },
  methods: {
    handleClick() {
      this.$emit('change', !this.checked)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.zto-radio {
  display: flex;
  width: 26rpx;
  height: 26rpx;
  border-radius: 26rpx;
  justify-content: center;
  align-items: center;
  border: 2rpx solid #999da3;
  box-sizing: border-box;

  &.checked {
    border-color: #0279ff;
    background: #0279ff;

    &.no-border {
      border: none;
    }
  }

  .right-white,
  .right-gray {
    width: 100%;
    height: 100%;
  }

  &.disabled {
    background: #f0f0f0 !important;
    border-color: #ddd !important;
  }
}
</style>
