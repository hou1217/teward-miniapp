<template>
  <uni-popup ref="dialog" type="center" :maskClick="maskClick" @change="handleChange">
    <view class="zto-dialog">
      <view class="title">
        <view class="text">{{ title }}</view>
      </view>
      <view v-if="btnList && btnList.length > 0" class="footer">
        <view class="one-btn-line">
          <view v-for="(item, i) in btnList" :key="i" class="btnwrap" @tap="triggerEvent(item)">
            <view class="btnname" :class="{ active: item.active }">{{ item.name }}</view>
            <view v-if="item.desc" class="btndesc">{{ item.desc }}</view>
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
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    color: $--color-text-primarys;
    font-weight: 500;
    padding: 30rpx 80rpx;
    box-sizing: border-box;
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
      line-height: 40rpx;
    }
  }

  .iconm {
    width: 80rpx;
    height: 80rpx;
    margin: 0 auto;
    margin-top: 30rpx;
  }
  .footer {
    .blue-light {
      background: #e8f3ff;
      color: $--color-primary !important;
      border-color: #e8f3ff !important;
    }

    .one-btn-line {
      .btnwrap {
        display: block;
        width: 100%;
        padding: 24rpx 48rpx;
        border-top: 1rpx solid #ebeced;
        box-sizing: border-box;
        .btnname {
          width: 100%;
          font-size: 36rpx;
          text-align: center;
          color: #999da3;
          &.active {
            color: $--color-primary;
          }
        }
        .btndesc {
          width: 100%;
          font-size: 24rpx;
          font-weight: normal;
          line-height: 38rpx;
          color: #999da3;
          margin-top: 12rpx;
        }
      }
    }
  }
}
</style>
