<template>
  <block>
    <view
      class="send-footer-submit"
      :class="isFFF ? 'line' : ''"
      catchtouchmove="true"
      :style="{ background: bgColor }"
    >
      <view class="submit-box">
        <view class="right-container" :class="submitDisable ? 'disabled' : ''" @click.stop="submit">
          <text>{{ submitTxt }}</text>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'sendFooterSubmit',
  props: {
    pro: {
      type: String,
      default: ''
    },
    submitDisable: {
      type: Boolean,
      default: true
    },
    submitTxt: {
      type: String,
      default: '提交'
    },
    bgColor: {
      type: String,
      default: '#fff'
    }
  },
  data() {
    return {}
  },
  computed: {
    isFFF() {
      return this.bgColor === '#fff'
    }
  },

  mounted() {},
  methods: {
    submit() {
      this.$emit('submit')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  height: $--send-footer-height;
  z-index: 50;
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;
  &.line {
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: -1rpx;
      right: 0;
      height: 1rpx;
      background: #e7e7e7;
    }
  }
  .submit-box {
    margin: 0;
    padding: 0;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    .right-container {
      width: 600rpx;
      height: 88rpx;
      background: #0659ee;
      border-radius: 44rpx;

      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #ffffff;

      display: flex;
      align-items: center;
      justify-content: center;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
</style>
