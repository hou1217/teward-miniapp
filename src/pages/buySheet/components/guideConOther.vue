<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-11-08 08:49:32
-->
<template>
  <view class="empty">
    <view class="title">操作说明：</view>
    <view class="list">
      <view class="list-item">
        <image
          class="img"
          src="https://fscdn.zto.com/fs41/M01/3B/DC/CgRReWVK7IeABbMQAAADHvSC_ok946.png"
          mode="scaleToFill"
        />
        <view class="de-ti">
          <text>选择面单</text>
          <text>查询报价</text>
        </view>
      </view>
      <image
        class="img-arrow"
        src="https://fscdn.zto.com/fs41/M01/CD/75/CgRRbWVK7IeAdEtZAAAB0Io7iXU741.png"
        mode="scaleToFill"
      />
      <view class="list-item">
        <image
          class="img"
          src="https://fscdn.zto.com/fs41/M00/CD/75/CgRRbWVK7IaAEgAUAAAE9Sl-St0072.png"
          mode="scaleToFill"
        />
        <view class="de-ti">
          <text>下单</text>
          <text>完成付款</text>
        </view>
      </view>
      <image
        class="img-arrow"
        src="https://fscdn.zto.com/fs41/M01/CD/75/CgRRbWVK7IeAdEtZAAAB0Io7iXU741.png"
        mode="scaleToFill"
      />
      <view class="list-item">
        <image
          class="img"
          src="https://fscdn.zto.com/fs41/M01/3B/DC/CgRReWVK7IaAc_9SAAAD9KtFRPU249.png"
          mode="scaleToFill"
        />
        <view class="de-ti">
          <text>面单余额</text>
          <text>实时到账</text>
        </view>
      </view>
    </view>
    <view class="one-title">一、如何快速准确查找要充值的店铺？</view>
    <view class="one">方法一：输入店铺名称</view>
    <view class="one-shuo">
      <image
        class="one-img"
        src="https://fscdn.zto.com/fs41/M06/CD/81/CgRRbWVK8IqATFwIAAADKjfWt4I880.png"
        mode="scaleToFill"
      />
      <view class="one-detail">XXXXXXXX旗舰店</view>
    </view>
    <view class="one">方法二：输入电子面单账号</view>
    <view class="one-shuo">
      <image
        class="one-img"
        src="https://fscdn.zto.com/fs41/M07/3B/E7/CgRReWVK8IqAOd8IAAAC8RMAnYU779.png"
        mode="scaleToFill"
      />
      <view class="two-detail">ZTO-123000000000</view>
    </view>
    <view class="one">方法三：输入电子面单绑定的手机号</view>
    <view class="one-shuo">
      <image
        class="one-img"
        src="https://fscdn.zto.com/fs41/M07/CD/81/CgRRbWVK8IqAb-_pAAACbnj_lw4817.png"
        mode="scaleToFill"
      />
      <view class="three-detail">150****0090</view>
    </view>
    <view class="tips">备注：若未查询到您的店铺，或不清楚电子面单账号等信息，您可以咨询合作网点获取</view>
    <view class="two">二、买面单提示“当前电子面单账号暂未开通面单充值权限”怎么办？</view>
    <view class="two-de">您可以直接联系合作网点，为您的电子面单账号配置面单单价</view>
  </view>
</template>

<script>
export default {
  name: 'guideConOther',
  components: {},
  data() {
    return {}
  },
  onLoad() {},
  onShow() {},
  methods: {}
}
</script>
<style lang="scss" scoped>
.empty {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 32rpx;
  box-sizing: border-box;
  .title {
    height: 36rpx;
    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 36rpx;
    color: #1f2835;
  }
  .list {
    padding: 32rpx 29rpx 0;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    .img-arrow {
      width: 62.73rpx;
      height: 17.12rpx;
      margin-top: 16rpx;
    }
    .list-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      .img {
        width: 38rpx;
        height: 38rpx;
      }
      .de-ti {
        margin-top: 19rpx;
        width: 96rpx;
        font-family: PingFang SC;
        font-size: 24rpx;
        font-weight: 400;
        color: #5c626c;
        display: flex;
        flex-direction: column;
        align-items: center;
      }
    }
  }
  .one-title {
    height: 22rpx;
    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 22rpx;
    margin-top: 40rpx;
    color: #1f2835;
  }
  .one {
    height: 32rpx;
    font-family: PingFang SC;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 32rpx;
    margin-top: 40rpx;
    color: #5c626c;
  }
  .two-detail {
    width: 334rpx;
    height: 56rpx;
    line-height: 54rpx;
    border-radius: 100rpx;
    background: #e3eeff;
    border: 1rpx solid #ffffff;
    text-align: center;

    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
  }
  .three-detail {
    width: 294rpx;
    height: 56rpx;
    line-height: 54rpx;
    border-radius: 100rpx;
    background: #e3eeff;
    border: 1rpx solid #ffffff;
    text-align: center;

    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
  }
  .one-shuo {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-top: 20rpx;
    .one-img {
      width: 40rpx;
      height: 40rpx;
      margin-right: 8rpx;
    }
    .one-detail {
      width: 294rpx;
      height: 56rpx;
      line-height: 54rpx;
      border-radius: 100rpx;
      background: #e3eeff;
      border: 1rpx solid #ffffff;
      text-align: center;

      font-family: PingFang SC;
      font-size: 28rpx;
      font-weight: 400;
    }
  }
  .tips {
    font-family: PingFang SC;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 38rpx;
    color: #999da3;
    margin-top: 32rpx;
  }
  .two {
    font-family: PingFang SC;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 42rpx;
    margin-top: 32rpx;
    color: #1f2835;
  }
  .two-de {
    font-family: PingFang SC;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 32rpx;
    color: #5c626c;
    margin-top: 32rpx;
  }
}
</style>
