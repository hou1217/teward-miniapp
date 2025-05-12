<template>
  <!-- 弹窗遮罩层 -->
  <view v-if="showPopup" class="popup-mask" @tap="closePopup">
    <!-- 弹窗主体 -->
    <view class="popup-content" @tap.stop>
      <!-- 弹窗标题 -->
      <view class="popup-header">
        <text class="title">售后商品列表</text>
        <text class="close" @tap="closePopup">×</text>
      </view>

      <!-- 滚动商品区域 -->
      <scroll-view class="goods-scroll" scroll-y>
        <!-- 商品列表 -->
        <view v-for="(item, index) in goodsList" :key="index" class="goods-item">
          <view class="goods-info">
            <text class="name">{{ item.name }}</text>
            <text class="spec">规格：{{ item.spec }}</text>
          </view>
          <view class="goods-status">
            <text class="quantity">{{ item.quantity }}</text>
            <text class="status-tag">{{ item.status }}</text>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      showPopup: false,
      goodsList: [
        {
          name: '夏季圆领印花男装情侣装',
          spec: 'XL，白色',
          quantity: 'x1',
          status: '退款商品'
        },
        // 根据图片示例复制第二条数据
        {
          name: '夏季圆领印花男装情侣装',
          spec: 'XL，白色',
          quantity: 'x1',
          status: '退款商品'
        }
      ]
    }
  },
  methods: {
    openPopup() {
      this.showPopup = true
    },
    closePopup() {
      this.showPopup = false
    }
  }
}
</script>

<style lang="scss" scoped>
/* 弹窗遮罩层 */
.popup-mask {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

/* 弹窗主体 */
.popup-content {
  width: 80%;
  max-width: 600rpx;
  background: #fff;
  border-radius: 16rpx;
  overflow: hidden;
}

/* 弹窗头部 */
.popup-header {
  padding: 24rpx;
  background: #f5f5f5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .title {
    font-size: 32rpx;
    font-weight: bold;
  }
  .close {
    font-size: 40rpx;
    color: #999;
  }
}

/* 滚动区域 */
.goods-scroll {
  max-height: 60vh;
  padding: 0 24rpx;
}

/* 商品项样式 */
.goods-item {
  padding: 24rpx 0;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  &:last-child {
    border-bottom: none;
  }

  .goods-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    .name {
      font-size: 28rpx;
      color: #333;
      margin-bottom: 12rpx;
    }
    .spec {
      font-size: 24rpx;
      color: #666;
    }
  }

  .goods-status {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    .quantity {
      font-size: 26rpx;
      color: #999;
    }
    .status-tag {
      margin-top: 8rpx;
      padding: 4rpx 12rpx;
      background: #fef0f0;
      color: #f56c6c;
      border-radius: 8rpx;
      font-size: 22rpx;
    }
  }
}
</style>
