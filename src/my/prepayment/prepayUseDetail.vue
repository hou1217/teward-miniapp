<template>
  <view class="useDetailwrap">
    <view class="title">
      <!-- <view class="titltext">{{ detailInfo.dealDesc }}</view> -->
      <view class="usemount">￥{{ detailInfo.dealType === 1 ? '+' : '-' }}{{ detailInfo.dealMoney }}</view>
    </view>
    <view class="contnetwrap">
      <view class="contonone">
        <text class="label">运单号</text>
        <text>{{ detailInfo.billCode | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">{{ detailInfo.dealType === 1 ? '加款方' : '扣款方' }}</text>
        <text>{{ detailInfo.deductSide | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">{{ detailInfo.dealType === 1 ? '加款操作人' : '扣款操作人' }}</text>
        <text>{{ detailInfo.deductOperator | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">{{ detailInfo.dealType === 1 ? '加款原因' : '扣款原因' }}</text>
        <text>{{ detailInfo.dealDesc | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">{{ detailInfo.dealType === 1 ? '加款依据' : '扣款依据' }}</text>
        <text>{{ detailInfo.deductDescribe | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">业务发生时间</text>
        <text>{{ detailInfo.businessDate | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">{{ detailInfo.dealType === 1 ? '加款时间' : '扣款时间' }}</text>
        <text>{{ detailInfo.describeDate | emptyFilter }}</text>
      </view>
      <view class="contonone">
        <text class="label">交易流水号</text>
        <text>{{ detailInfo.waterCode | emptyFilter }}</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  components: {},
  filters: {
    emptyFilter(value) {
      if (value) return value
      return '-'
    }
  },
  mixins: [],
  data() {
    return {
      detailInfo: {}
    }
  },
  onLoad(query) {
    const detailInfo = JSON.parse(query.detailStr)
    this.detailInfo = detailInfo
  },
  onShow() {},

  methods: {}
}
</script>
<style lang="scss" scoped>
.useDetailwrap {
  position: absolute;
  width: 100%;
  min-height: 100%;
  overflow: auto;
  background: #ffffff;
  padding-top: 76rpx;
  .title {
    .titltext {
      font-size: 28rpx;
      line-height: 36rpx;
      text-align: center;
      color: #999da3;
    }
    .usemount {
      text-align: center;
      font-size: 52rpx;
      font-weight: bolder;
      line-height: 60rpx;
      margin-top: 16rpx;
    }
  }
  .contnetwrap {
    width: 100%;
    padding: 0 48rpx;
    box-sizing: border-box;
    margin-top: 90rpx;
    .contonone {
      font-size: 28rpx;
      line-height: 36rpx;
      color: #1f2835;
      margin-bottom: 30rpx;
      &:nth-last-child(1) {
        margin-bottom: 0;
      }
      .label {
        display: inline-block;
        width: 220rpx;
        color: #999da3;
      }
    }
  }
}
</style>
