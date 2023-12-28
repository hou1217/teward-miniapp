<template>
  <send-popup ref="popup" :bgColor="bgColor" title=" " :showClose="false">
    <template slot="content">
      <view class="content">
        <view class="content-box">
          <image
            class="alert-img"
            src="https://fscdn.zto.com/fs8/M02/BA/6C/CgRfYWSkw7KAKKaZAAAI8ZHiDHI136.png"
            mode="aspectFit"
          />
          <view class="tips"
            >确认后，将在&nbsp;{{ '' }}<view class="one">1&nbsp;{{ '' }}</view
            >分钟内为您充值到账</view
          >
          <view class="tips2">具体费用请您与网点线下结算！</view>
          <view class="count">
            <view class="count-left">充值<span v-if="pro === 'mul'">总</span>数量</view>
            <view class="count-right">{{ numChecked ? numChecked : '-' }} <span>单</span></view>
          </view>
          <view v-if="pro === 'mul'" class="count countnotfirst">
            <view class="count-left">充值面单账号数</view>
            <view class="count-right">{{ totalSheetCount ? totalSheetCount : '-' }} <span>个</span></view>
          </view>
        </view>
        <view class="content-space"></view>
        <view class="content-btn-list">
          <view v-for="(item, index) in btnList" :key="index" class="btn" @tap="triggerEvent(item)">
            <text class="btn-txt">{{ item.name }}</text>
          </view>
        </view>
      </view>
    </template>
  </send-popup>
</template>

<script>
export default {
  props: {
    pro: {
      type: String,
      default: ''
    },
    btnList: {
      type: Array,
      default: () => []
    },
    numChecked: {
      type: [String, Number],
      default: ''
    },
    totalSheetCount: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {}
  },
  computed: {},
  onLoad() {},
  methods: {
    open() {
      this.$nextTick(() => {
        this.$refs.popup.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$refs.popup.close()
      })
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

<style lang="scss">
.content {
  width: 100%;
  height: auto;
  position: relative;
  overflow: hidden;
  .content-box {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    .alert-img {
      display: inline-block;
      width: 72rpx;
      height: 72rpx;
      // margin-top: 69rpx;
    }
    .tips {
      width: 750rpx;
      font-size: 36rpx;
      font-weight: normal;
      margin-top: 26rpx;
      text-align: center;
      color: #333333;
      font-weight: 500;

      display: flex;
      align-items: center;
      justify-content: center;
      .one {
        font-style: italic;
        font-weight: bold;
        font-family: Arial;
        font-weight: 600;
        font-size: 48rpx;
        color: #f5242d;
      }
    }
    .tips2 {
      width: 700rpx;
      font-weight: 400;
      font-size: 32rpx;
      text-align: center;
      color: #666666;
      margin-top: 5rpx;
    }
    .count {
      width: 100%;
      height: 110rpx;
      line-height: 110rpx;
      box-sizing: border-box;
      margin-top: 74rpx;
      padding: 0 32rpx;
      border-top: 1rpx solid #ededed;
      border-bottom: 1rpx solid #ededed;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      &.countnotfirst {
        margin-top: 0;
      }
      .count-left {
        font-size: 28rpx;
        color: #666666;
      }
      .count-right {
        color: #333333;
        font-size: 36rpx;
        font-weight: 500;
        span {
          font-weight: 400;
          font-size: 28rpx;
          margin-left: 16rpx;
        }
      }
    }
  }
  .content-space {
    height: 130rpx;
  }
  .content-btn-list {
    position: absolute;
    height: 130rpx;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 50;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: row;
    background: #ffffff;
    .btn {
      display: flex;
      align-items: center;
      justify-content: center;
      // position: relative;

      width: 300rpx;
      height: 88rpx;
      box-sizing: border-box;
      background: #ffffff;
      border-radius: 44rpx;
      border: 1px solid #0659ee;

      .btn-txt {
        color: #0659ee;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
      // &:nth-child(1)::after {
      //   position: absolute;
      //   content: '';
      //   width: 2rpx;
      //   height: 34rpx;
      //   background: #e6e6e6;
      //   // z-index: 51;
      //   top: 50%;
      //   right: 0;
      //   transform: translateY(-50%);
      // }
    }
    .btn:not(:first-child) {
      margin-left: 34rpx;
      background: #0659ee;
      display: flex;
      align-items: center;
      justify-content: center;
      .btn-txt {
        color: #fff;
        font-size: 32rpx;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
      }
    }
  }
}
</style>
