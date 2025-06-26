<template>
  <block>
    <view class="send-footer-submit" catchtouchmove="true">
      <view class="submit-box">
        <!-- (isSave ? '_default' : '') -->
        <view v-if="action === 'c_port'" :class="'default '" @tap="onSave">
          <zto-radio :checked="isSave" />
          <view class="default-text">
            <text>保存到地址簿</text>
          </view>
        </view>
        <view v-else :class="'default '"></view>
        <view class="opt">
          <view v-if="textareaValue" class="addr-empty cus-btn-disable-press" hover-class="hover" @tap="onEmpty"
            >清空</view
          >
          <view
            v-if="before.length > 0 && before.length <= 10"
            class="btn intell_btn cus-btn-press"
            hover-class="hover"
            @tap="intellAnalysis"
          >
            <text>确认</text>
            <!-- <text v-if="before.length > 0">{{ before.length }}条</text> -->
          </view>
          <view v-else class="btn disable">确认</view>
        </view>
      </view>
    </view>
  </block>
</template>

<script>
export default {
  name: 'submitBtn',
  props: {
    textareaValue: {
      type: String,
      default: ''
    },
    isSave: {
      type: Boolean,
      default: false
    },
    disabled: {
      type: Boolean,
      default: true
    },
    before: {
      type: Array,
      default: () => []
    },
    action: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  computed: {},

  mounted() {},
  methods: {
    onSave() {
      this.$emit('onSave')
    },
    onEmpty() {
      this.$emit('onEmpty')
    },
    intellAnalysis() {
      this.$emit('intellAnalysis')
    },
    addAfterSales() {
      this.$emit('submitBtn')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.send-footer-submit {
  width: 100%;
  height: 128rpx;
  z-index: 50;
  background: #fff;
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
  display: flex;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: -1rpx;
    right: 0;
    height: 1rpx;
    background: $--color-line-primary;
  }
  .submit-box {
    margin: 0;
    padding: 0;
    width: 100%;
    padding: 0 35rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .default {
      display: flex;
      align-items: center;
      font-size: 28rpx;
      color: #5c626c;
    }

    ._default {
      color: #006aff;
    }

    .default-text {
      margin-left: 10rpx;
      position: relative;
    }

    .default-text-prompt {
      position: absolute;
      top: -90rpx;
      background: #333333;
      width: 240rpx;
      left: -30rpx;
      padding: 10rpx 20rpx;
      border-radius: 8rpx;
      color: #fff;
    }

    .default-text-prompt .jiao {
      width: 30rpx;
      height: 30rpx;
      transform: rotate(45deg);
      background: #333333;
      position: absolute;
      bottom: -12rpx;
      border-radius: 8rpx;
      z-index: -1;
      left: 30rpx;
    }

    .opt {
      display: flex;
      align-items: center;
    }

    .addr-empty {
      font-size: 32rpx;
      width: 150rpx;
      height: 88rpx;
      line-height: 84rpx;
      box-sizing: border-box;
      text-align: center;
      border-radius: 44rpx;
      opacity: 1;
      color: $--color-button-weak;
      border: 2rpx solid $--color-border-light;
      position: relative;
    }

    .btn {
      width: 220rpx;
      height: 88rpx;
      line-height: 88rpx;
      border-radius: 44rpx;
      text-align: center;
      color: $--color-white;
      margin-left: 20rpx;
      position: relative;
      background: $--color-primary;
    }

    .disable {
      opacity: 0.6;
    }
  }
}
</style>
