<template>
  <view class="big-customer-subsidy-detail">
    <view class="subsidy-list">
      <view v-for="(item, index) in tableData" :key="index" class="subsidy-list-col">
        <view class="shopName">{{ item.shopName }}</view>
        <view class="sendTime">{{ item.shopName }}</view>
        <view class="subsidyInfo">
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴单量</view>
            <view class="subsidyInfoNum">234234234</view>
          </view>
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴单量</view>
            <view class="subsidyInfoNum">234234234</view>
          </view>
          <view class="subsidyInfoCol">
            <view class="subsidyInfoText">补贴单量</view>
            <view class="subsidyInfoNum">234234234</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  data() {
    return {
      loading: false,
      tableData: [],
      pageSize: 10,
      pageNum: 1,
      total: 100
    }
  },
  onLoad(options) {
    this.getList()
  },
  onPullDownRefresh() {
    this.tableData = []
    this.getList()
  },
  onReachBottom() {
    if (this.total <= this.tableData.length) return
    this.getList()
  },
  methods: {
    getList() {
      for (let i = 0; i < 10; i++) {
        const obj = {}
        obj.shopName = `name${i}`
        this.tableData.push(obj)
        uni.stopPullDownRefresh()
      }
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
