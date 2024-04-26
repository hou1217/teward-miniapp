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
  height: 160rpx;
  z-index: 50;
  position: fixed;
  bottom: 0;
  left: 0;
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
    margin: 0 auto;
    padding-top: 20rpx;
    width: 100%;
    .right-container {
      width: 685rpx;
      height: 88rpx;
      line-height: 88rpx;
      background: #006aff;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: bold;
      text-align: center;
      color: #ffffff;
      margin: 0 auto;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
</style>
