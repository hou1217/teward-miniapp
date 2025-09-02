<template>
  <view class="return-and-retrieval-order">
    <view class="return-header-wrap">
      <view class="return-tab-wrap">
        <view class="title-sel" :class="0 === currentIndex ? 'title-sel-selected' : ''" @tap.stop="titleClick(0)">
          <text class="tab-text">新增订单</text>
          <view v-if="currentIndex === 0" class="line-style"></view>
        </view>
        <view class="title-sel" :class="1 === currentIndex ? 'title-sel-selected' : ''" @tap.stop="titleClick(1)">
          <text class="tab-text">订单列表</text>
          <view v-if="currentIndex === 1" class="line-style"></view>
        </view>
      </view>
      <view class="btn-list">
        <view class="btn-col">
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/return-price.png"
            class="icon-image"
          />
          <view class="btn-text" @tap="onViewPrice">报价单</view>
        </view>
        <view class="btn-col">
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/return-bill.png"
            class="icon-image"
          />
          <view class="btn-text" @tap="onViewOrder">对账单</view>
        </view>
      </view>
    </view>
    <view class="content-list">
      <AddReturnAndRetrievalOrder
        v-if="0 === currentIndex"
        ref="addReturnAndRetrievalOrder"
        @changeTab="titleClick(1)"
      />
      <return-order-list v-if="currentIndex === 1" ref="returnOrderList"></return-order-list>
    </view>
  </view>
</template>

<script>
import AddReturnAndRetrievalOrder from './addReturnAndRetrievalOrder.vue'
import ReturnOrderList from '../returnOrderList/index.vue'

export default {
  components: {
    AddReturnAndRetrievalOrder,
    ReturnOrderList
  },
  data() {
    return {
      currentIndex: 0,
      action: ''
    }
  },
  computed: {},
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    const { action } = options
    if (action) this.action = action
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.$refs.addReturnAndRetrievalOrder.onShowClone()
    try {
      if (this.action === 'h5') {
        getApp().globalData.zcatTrack('小程序退货取回', 'h5')
      } else {
        getApp().globalData.zcatTrack('小程序退货取回', '首页入口')
      }
    } catch (error) {}
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},
  methods: {
    chooseGoodsInfo(item) {
      this.$refs.addReturnAndRetrievalOrder.chooseGoodsInfo(item)
    },
    getSenderInfo(item) {
      this.$refs.addReturnAndRetrievalOrder.getSenderInfo(item)
    },
    getReceiverInfo(item) {
      this.$refs.addReturnAndRetrievalOrder.getReceiverInfo(item)
    },
    onViewOrder() {
      uni.navigateTo({
        url: '/pagesActivity/discountList/index'
      })
    },
    onViewPrice() {
      uni.navigateTo({
        url: `/pagesActivity/activityQuoteList/index?channel=`
      })
    },
    titleClick(index) {
      if (this.currentIndex === index) return
      this.$nextTick(() => {
        this.currentIndex = index
        console.log(this.currentIndex)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-list {
  display: flex;
  align-items: center;
  .btn-col {
    display: flex;
    align-items: center;
    padding-left: 32rpx;
    .icon-image {
      width: 28rpx;
      height: 28rpx;
    }
    .btn-text {
      font-size: 24rpx;
      padding-left: 8rpx;
      color: #006aff;
    }
  }
}
.return-header-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #ffffff;
  padding: 0 32rpx 0 8rpx;
  .return-tab-wrap {
    display: flex;
    align-items: center;
    .title-sel {
      padding: 24rpx;
      position: relative;
      .tab-text {
        font-size: 28rpx;
        color: #1f2835;
        padding-bottom: 18rpx;
      }
      &.title-sel-selected {
        .tab-text {
          font-size: 28rpx;

          font-weight: 500;
          color: #006aff;
        }
        .line-style {
          background: #006aff;
        }
      }
      .line-style {
        background: white;
        height: 6rpx;
        width: 82rpx;
        position: absolute;
        bottom: 0;
        left: 40rpx;
        margin-top: 10rpx;
        border-radius: 6rpx 0 6rpx 0;
        overflow: hidden;
      }
    }
  }
}
</style>
