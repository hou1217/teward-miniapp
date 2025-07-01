<template>
  <view v-if="action !== 'c_port'" class="check-btn-line">
    <view v-if="mode !== 5" class="check-wrap" @tap="switchSave">
      <zto-radio :checked="saveAddress" :disabled="isDisabled" />
      <text class="text">{{ !isSender ? '保存到地址簿' : '设为默认寄件人' }} </text>
    </view>
    <view v-else></view>
    <view class="clear-btn" @tap="clearData">清空</view>
  </view>
</template>
<script>
export default {
  name: 'itemTop',
  components: {},
  props: {
    // eslint-disable-next-line
    mode: {
      type: Number
    },
    isFirst: {
      type: Boolean,
      default: false
    },
    isSender: {
      type: Boolean,
      default: false
    },
    isClear: {
      type: Boolean,
      default: false
    },
    isDisabled: {
      type: Boolean,
      default: false
    },
    saveAddress: {
      type: Boolean,
      default: false
    },
    action: {
      type: String,
      default: ''
    }
  },
  data() {
    return {}
  },
  mounted() {},

  methods: {
    switchSave() {
      this.$emit('switchSave')
    },
    clearData() {
      this.$emit('clearData')
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
.check-btn-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  height: 99rpx;
  // padding: 30rpx 30rpx 0 0;
  // border-top: 1rpx solid #f3f3f3;

  .check-wrap {
    display: flex;
    align-items: center;
    justify-content: flex-start;

    .text {
      margin-left: 10rpx;
      font-size: 28rpx;
      color: #666;
    }
  }
  .clear-btn {
    width: 127rpx;
    height: 36rpx;
    text-align: center;
    font-size: 28rpx;
    color: $--color-primary;
    &.disabled {
      opacity: 0.5;
    }
  }
}
</style>
