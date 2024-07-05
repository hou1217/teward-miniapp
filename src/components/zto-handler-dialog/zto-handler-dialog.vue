<template>
  <uni-popup ref="dialog" type="center" :maskClick="maskClick" @change="handleChange">
    <view class="zto-dialog">
      <view class="title">
        <view class="text">您还没有可使用的电子面单账号，请先绑定</view>
      </view>
      <view v-if="btnList && btnList.length > 0" class="footer">
        <view class="one-btn-line">
          <view v-for="(item, i) in btnList" :key="i" class="btn" @tap="triggerEvent(item)">
            <view class="btnname">{{ item.name }}</view>
            <view class="btndesc">{{ item.desc }}</view>
          </view>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script>
import uniPopup from '@/components/uni-popup/uni-popup'

export default {
  components: {
    uniPopup
  },
  props: {
    title: {
      type: String,
      default: ''
    },
    btnList: {
      type: Array,
      default: () => []
    },
    maskClick: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    open() {
      this.$refs.dialog.open()
    },
    close() {
      this.$refs.dialog.close()
    },
    handleChange(isVisible) {
      if (!isVisible) {
        this.$emit('close')
      }
    },
    triggerEvent(item) {
      this.close()
      if (item && item.event) {
        this.$emit(item.event)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/scss/themeVar.scss';

.zto-dialog {
  background: #fff;
  border-radius: $--border-radius-md;
  width: 630rpx;
  padding-top: 10rpx;

  .title {
    color: $--color-text-primarys;
    height: 44rpx;
    font-weight: 500;
    padding: 0 48rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 30rpx;
    .icon {
      width: 46rpx;
      height: 46rpx;
      background-repeat: no-repeat;
      margin-right: 20rpx;
      view {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    .text {
      font-size: 30rpx;
      font-weight: 500;
      text-align: center;
      line-height: 44rpx;
    }
  }

  .iconm {
    width: 80rpx;
    height: 80rpx;
    margin: 0 auto;
    margin-top: 30rpx;
  }

  .content {
    padding: 0 48rpx;
    margin-top: 30rpx !important;
    margin-bottom: 40rpx !important;
    box-sizing: border-box;
    overflow-y: scroll;
    &.content-other {
      margin-top: 50rpx !important;
    }
    .text {
      font-size: 30rpx;
      line-height: 40rpx;
      color: $--color-text-primarys;
      white-space: pre-line;
    }
  }

  .footer {
    border-top: 1rpx solid $--color-line-primary;
    box-sizing: border-box;
    .two-btn-line {
      padding: 0 48rpx;
      display: flex;
      justify-content: space-between;

      .btn {
        width: 315rpx;
        height: 98rpx;
        box-sizing: border-box;
        font-size: 36rpx;
        color: $--color-text-placeholder;
        display: flex;
        align-items: center;
        justify-content: center;

        &:last-child {
          color: $--color-primary;
          border-left: 1rpx solid $--color-line-primary;
        }
      }
    }

    .blue-light {
      background: #e8f3ff;
      color: $--color-primary !important;
      border-color: #e8f3ff !important;
    }

    .one-btn-line {
      padding: 0 48rpx;

      .btn {
        height: 98rpx;
        line-height: 98rpx;
        display: block;
        font-size: 36rpx;
        color: $--color-primary;
        text-align: center;
      }
    }
  }
}
</style>
