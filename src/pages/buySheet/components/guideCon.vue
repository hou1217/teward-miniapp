<template>
  <view class="new-guide">
    <view class="problem">—— 如何准确查找充值的面单？ ——</view>
    <view class="answer-one">
      <image
        class="answer-one-img"
        src="https://fscdn.zto.com/fs41/M04/A8/4E/CgRRbWU4rPaAbqiSAAADv1uKp3g130.png"
        mode=""
      />
      <text>1、面单绑定的手机号</text>
    </view>
    <view class="answer-one">
      <image
        class="answer-one-img"
        src="https://fscdn.zto.com/fs41/M01/16/EB/CgRReWU4rPeAZ1I4AAADnI3T_JY335.png"
        mode=""
      />
      <text>2、通过店铺名称+服务网点进行模糊检索</text>
    </view>
    <view class="detail">
      <text class="detail-one">网点录入名称和实际名称可能存在差异，以及可能存在店铺名称重复等问题，</text>
      <text class="detail-two">本方式查找面单存在概率性</text>
    </view>
    <view class="answer-one">
      <image
        class="answer-one-img"
        src="https://fscdn.zto.com/fs41/M0B/16/EB/CgRReWU4rPaATywPAAAC_gkJ6bc211.png"
        mode=""
      />
      <text>3、面单账号（字母和数字组成）</text>
    </view>
    <view class="detail">示例：ZTO49590606979</view>
  </view>
</template>

<script>
export default {
  name: 'guideCon',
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
.new-guide {
  padding: 56rpx 32rpx 0;
  display: flex;
  flex-direction: column;
  .problem {
    align-self: center;
    font-family: PingFang SC;
    font-size: 24rpx;
    height: 36rpx;
    line-height: 36rpx;
    letter-spacing: 0px;
    color: #999da3;
    text-align: center;
  }
  .answer-one {
    margin-top: 48rpx;
    display: flex;
    align-items: center;
    flex-direction: row;
    font-family: PingFang SC;
    font-size: 28rpx;
    height: 42rpx;
    line-height: 42rpx;
    letter-spacing: 0px;
    color: #5c626c;
    .answer-one-img {
      width: 28rpx;
      height: 28rpx;
      margin-right: 16rpx;
    }
  }
  .detail {
    margin-top: 11rpx;
    font-family: PingFang SC;
    font-size: 24rpx;
    font-weight: 400;
    line-height: 42rpx;
    letter-spacing: 0px;
    color: #999da3;
    .detail-two {
      color: #eb2a33;
    }
  }
}
</style>
