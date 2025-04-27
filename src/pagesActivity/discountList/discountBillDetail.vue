<template>
  <view class="discountBillDetail">
    <view class="page-status" :class="success ? 'success' : 'fail'">
      <view class="flexRow">
        <img
          :src="
            success
              ? 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:f17712e38c264dae84a07693624db1ec.png'
              : 'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:3f963c6dc5de469d9fad86027f7fa7c5.png'
          "
          class="icon"
        /><span class="status">{{ success ? '已结算' : '结算失败' }}</span>
      </view>
      <view class="fail-reson">失败原因失败原因失败原因</view>
    </view>
    <view class="page-bill-info">
      <view class="boldTxt item-view">运单信息：</view>
      <view class="item-view">
        <view class="label">运单号：</view>
        <span calss="value">88888888888</span>
      </view>
      <view class="item-view">
        <view class="label">发件人信息：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
      <view class="item-view">
        <view class="label">发件人地址：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
      <view class="item-view">
        <view class="label">下单时间：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
      <view class="item-view">
        <view class="label">揽收时间：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
    </view>
    <view class="page-bill-info">
      <view class="boldTxt item-view">结算信息：</view>
      <view class="item-view">
        <view class="label">结算重量：</view>
        <span calss="value">88888888888</span>
      </view>
      <view class="item-view">
        <view class="label">结算报价：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
      <view class="item-view">
        <view class="label">结算时间：</view>
        <span class="value">上海市青浦区华新镇华南路232号</span>
      </view>
      <view class="item-view">
        <view class="label">结算金额：</view>
        <span class="value redTxt">$33</span>
      </view>
    </view>
  </view>
</template>

<script>
// 逻辑代码
const app = getApp()
export default {
  components: {},
  data() {
    return {
      success: false
    }
  },
  methods: {}
}
</script>

<style scoped lang="scss">
.discountBillDetail {
  padding: 31rpx 24rpx;
  background-color: #f5f8fc;
  padding-bottom: 80rpx;

  .page-status {
    height: 120rpx;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 20rpx;

    .icon {
      width: 36rpx;
      height: 36rpx;
    }

    &.success {
      border-radius: 20rpx;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:63ae0231c83e43969e2719112b2a258e.png');
      background-size: cover;

      .status {
        color: #37c21b;
        font-size: 36rpx;
        font-weight: 600;
      }
    }
    &.fail {
      border-radius: 20rpx;
      background-image: url('https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:827ff02b1c8941708a57f9c139175f48.png');
      background-size: cover;

      .status {
        color: #eb2a33;
        font-size: 36rpx;
        font-weight: 600;
      }
    }
    .flexRow {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .fail-reson {
      color: #5c626c;
      font-size: 24rpx;
    }
  }
  .page-bill-info {
    background-color: #ffffff;
    border-radius: 20rpx;
    padding: 0 30rpx;
    margin-bottom: 20rpx;
  }
  .boldTxt {
    color: #00162e;
    font-size: 28rpx;
    font-weight: 500;
  }
  .item-view {
    padding: 28rpx 0;
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .label {
    width: 176rpx;
    font-size: 28rpx;
    color: #5c626c;
  }
  .value {
    color: #1f2835;
    font-size: 28rpx;
  }
  .redTxt {
    color: #eb2a33;
  }
}
</style>
