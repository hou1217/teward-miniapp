<template>
  <view class="big-customer-subsidy-detail">
    <view class="subsidy-list">
      <view v-for="(item, index) in tableData" :key="index" class="subsidy-list-col">
        <view class="shopName">{{ item.shopName }}</view>
        <view class="sendTime">发货日期 {{ item.statDate }}</view>
        <view class="subsidyInfo">
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴单量</view>
            <view class="subsidyInfoNum">{{ item.refundOrderSum }}</view>
          </view>
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴单价</view>
            <view class="subsidyInfoNum">￥{{ item.refundAmountPer }}</view>
          </view>
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴总费用</view>
            <view class="subsidyInfoNum">￥{{ item.refundAmountSum }}</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { listKcRefundDetailApi } from '@/api/buySheet/buySheet'

export default {
  data() {
    return {
      loading: false,
      tableData: [],
      payOrderNo: ''
    }
  },
  onLoad(options) {
    this.payOrderNo = options.payOrderNo
    this.getList()
  },
  methods: {
    getList() {
      listKcRefundDetailApi({
        payOrderNo: this.payOrderNo
      }).then(res => {
        if (res.status) {
          this.tableData = res.result || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 1500
          })
        }
      })
    }
  }
}
</script>
<style scoped lang="scss">
.big-customer-subsidy-detail {
  width: 100%;
  height: 100%;
  .subsidy-list {
    padding: 20rpx;
    .subsidy-list-col {
      border-radius: 24rpx;
      background-color: #ffffff;
      padding: 24rpx;
      margin-bottom: 20rpx;
      .subsidyInfo {
        display: flex;
        align-items: center;
        background: #f5f8fc;
        border-radius: 12rpx;
        .subsidyInfoCol {
          width: 33.33%;
          padding: 20rpx 0;
          text-align: center;
          .subsidyInfoText {
            font-size: 24rpx;
            color: #999da3;
          }
          .subsidyInfoNum {
            font-size: 32rpx;
            font-weight: 500;
            color: #1f2835;
          }
        }
      }
      .shopName {
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
      }
      .sendTime {
        font-size: 26rpx;
        color: #999999;
        padding-top: 8px;
        padding-bottom: 16rpx;
      }
    }
  }
}
</style>
