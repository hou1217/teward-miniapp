<template>
 <view class="useDetailwrap">
    <view class="title">
      <view class="titltext">运费-中转费</view>
      <view class="usemount">-￥899.00</view>
    </view>
    <view class="contnetwrap">
        <view class="contonone">
          <text class="label">运单号</text>
          <text>9090900808098908</text>
        </view>
        <view class="contonone">
          <text class="label">扣款方</text>
          <text>发件网点</text>
        </view>
        <view class="contonone">
          <text class="label">扣款操作人</text>
          <text>Alasn</text>
        </view>
        <view class="contonone">
          <text class="label">扣款依据</text>
          <text>一句句u急急急斤斤计较</text>
        </view>
        <view class="contonone">
          <text class="label">业务发生时间</text>
          <text>2024年-04-21 10:03:21</text>
        </view>
        <view class="contonone">
          <text class="label">扣款时间</text>
          <text>2024年-04-21 10:03:21</text>
        </view>
        <view class="contonone">
          <text class="label">交易流水号</text>
          <text>9098080809008</text>
        </view>
    </view>
  </view>
</template>

<script>
    const app = getApp()
    export default {
      components: {},
      mixins: [],
      data() {
        return {}
      },
      onLoad(query) {},
      onShow() {},

      methods: {
        
      }
    }
</script>
<style lang="scss" scoped>
.useDetailwrap{
	position: absolute;
  width: 100%;
	min-height: 100%;
	overflow: auto;
	background: #ffffff;
  padding-top: 76rpx;
  .title{
    .titltext{
      font-size: 28rpx;
      line-height: 36rpx;
      text-align: center;
      color: #999DA3;
    }
    .usemount{
			text-align: center;
      font-size: 52rpx;
      font-weight: bolder;
      line-height: 60rpx;
      margin-top: 16rpx;
    }
  }
  .contnetwrap{
    width: 100%;
    padding: 0 48rpx;
    box-sizing: border-box;
    margin-top: 90rpx;
    .contonone{
      font-size: 28rpx;
      line-height: 36rpx;
      color: #1F2835;
      margin-bottom: 30rpx;
      &:nth-last-child(1){
        margin-bottom: 0;
      }
      .label{
        display: inline-block;
        width: 220rpx;
        color: #999DA3;
      }
    }
  }
}
</style>
