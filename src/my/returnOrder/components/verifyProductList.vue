<template>
  <view class="verify-goods">
    <view class="flexRowBetween mrHor28 billInfo">
      <view><text>运单号： 324324324</text></view>
      <view>售后编号：32432423432</view>
    </view>
    <scroll-view>
      <view> </view>
    </scroll-view>
    <view class="footer">
      <view class="btn remark-btn wt200 mr32" @click="onCancel">取消</view>
      <view class="btn refund-btn">验货完成</view>
    </view>
  </view>
</template>
<script>
export default {
  data() {
    return {}
  },
  methods: {
    onCancel() {
      this.$emit('cancel')
    }
  }
}
</script>
<style lang="scss" scoped>
.verify-goods {
  .mrHor28 {
    margin-inline: 28rpx;
  }
  .billInfo {
    color: #1f2835;
    font-size: 24rpx;
  }
  .flexRowBetween {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .footer {
    justify-content: flex-end;
    .wt200 {
      width: 200rpx;
    }
    .mr32 {
      margin-right: 32rpx;
    }
  }
}
</style>
