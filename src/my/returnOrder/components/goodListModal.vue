<template>
  <view v-if="visible" class="modal-mask" @tap="handleClose">
    <view class="modal-container" @tap.stop>
      <!-- 头部 -->
      <view class="modal-header">
        <text class="title">商品信息</text>
        <text class="close-btn" @tap="handleClose">×</text>
      </view>

      <!-- 主体内容 -->
      <scroll-view scroll-y class="content-wrapper" style="height: 730rpx">
        <!-- 订单信息 -->
        <view class="info-group">
          <view class="info-item">
            <text class="label">运单号：</text>
            <text class="value">73218310982301</text>
          </view>
          <view class="info-item">
            <text class="label">退款金额</text>
            <text class="price">¥322.34</text>
          </view>
          <view class="info-item">
            <text class="label">售后状态：</text>
            <text class="value">待商家确认</text>
          </view>
          <view class="info-item">
            <text class="label">售后编号：</text>
            <text class="value">7534574656546</text>
          </view>
        </view>

        <!-- 商品列表 -->
        <view class="goods-list">
          <view v-for="(item, index) in goods" :key="index" class="goods-item">
            <image :src="item.image" class="goods-image" mode="aspectFill" />
            <view class="goods-info">
              <text class="goods-title">{{ item.name }}</text>
              <text class="goods-quantity">×{{ item.quantity }}</text>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 底部按钮 -->
      <view class="action-buttons">
        <view class="btn remark-btn">入库备注</view>
        <view class="btn refuse-btn">拒绝退款</view>
        <view class="btn agree-btn">同意退款</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    visible: Boolean,
    goods: {
      // 商品数据
      type: Array,
      default: () => [
        {
          image: '/static/goods1.png',
          name: '百诺恩儿童学生牙刷软毛宽头全覆盖宝宝家用牙刷4支装正品旗舰店',
          quantity: 1
        },
        {
          image: '/static/goods2.png',
          name: '百诺恩316不锈钢儿童保温杯高颜值便携小巧直饮水杯',
          quantity: 2
        },
        {
          image: '/static/goods2.png',
          name: '百诺恩316不锈钢儿童保温杯高颜值便携小巧直饮水杯',
          quantity: 2
        },
        {
          image: '/static/goods2.png',
          name: '百诺恩316不锈钢儿童保温杯高颜值便携小巧直饮水杯',
          quantity: 2
        }
      ]
    }
  },

  methods: {
    handleClose() {
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss" scoped>
.modal-mask {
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

.modal-container {
  width: 100%;
  height: 1061rpx;
  background: #fff;
  border-radius: 16rpx;
  position: absolute;
  bottom: 0;
}

.modal-header {
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1rpx solid #eee;
  position: relative;

  .title {
    font-size: 34rpx;
    color: #333;
    font-weight: 500;
  }

  .close-btn {
    position: absolute;
    right: 30rpx;
    font-size: 40rpx;
    color: #999;
    padding: 20rpx;
  }
}

.content-wrapper {
  max-height: 60vh;
  background: #f2f3f5;
}

.info-group {
  background: #ffffff;
  padding: 24rpx;
  .info-item {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20rpx;
    font-size: 28rpx;

    .label {
      color: #666;
    }
    .value {
      color: #333;
    }
    .price {
      color: #e64340;
      font-weight: bold;
    }
  }
}

.goods-list {
  padding-bottom: 30rpx;
  .goods-item {
    display: flex;
    padding: 20rpx;
    margin: 16rpx 24rpx;
    background: #ffffff;
    border-radius: 24rpx;

    .goods-image {
      width: 120rpx;
      height: 120rpx;
      border-radius: 8rpx;
      margin-right: 20rpx;
    }

    .goods-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .goods-title {
      font-size: 26rpx;
      color: #333;
      line-height: 1.4;
    }

    .goods-quantity {
      font-size: 24rpx;
      color: #999;
      align-self: flex-end;
    }
  }
}

.action-buttons {
  display: flex;
  padding: 30rpx;
  border-top: 1rpx solid #eee;

  .btn {
    height: 88rpx;
    border-radius: 44rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28rpx;
    padding: 0 40rpx;

    &.remark-btn {
      width: 207rpx;
      background: #f8f8f8;
      color: #666;
      border: 2rpx solid #e0e1e3;
    }

    &.refuse-btn {
      border: 1rpx solid #e64340;
      color: #e64340;
      margin: 0 30rpx;
    }

    &.agree-btn {
      background: #007aff;
      color: #fff;
    }
  }
}
</style>
