<template>
  <view class="shop">
    <view class="shop-title">商品信息</view>
    <view v-if="list && list.length > 0" class="shop-list">
      <view v-for="(item, index) in list" :key="index" class="item">
        <view class="img-box">
          <image
            mode="aspectFit"
            class="img"
            :src="
              item.productImage === 'null' || !item.productImage
                ? 'https://fscdn.zto.com/fs21/M02/86/68/CgRRhGORuIaAbUJ3AAAj7Stq35g286.png'
                : item.productImage
            "
            :data-src="item.productImage"
            @tap="showShopImage"
          ></image>
        </view>

        <view class="info">
          <view class="name">{{ item.productDescription }}</view>
          <view class="money">
            <text class="moneyCode">￥</text>
            {{ item.productPrice }}
          </view>
        </view>
      </view>
    </view>
    <view v-else class="shop-list">
      <image class="empty-img" src="https://fscdn.zto.com/fs8/M03/20/0D/CgRRcWN65nqAXnJ5AABufN9XOnw068.png"></image>
      <text class="empty-tips">暂无商品</text>
    </view>
  </view>
</template>

<script>
export default {
  name: 'excusive',
  props: {
    title: {
      type: String,
      default: ''
    },
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  computed: {},

  created() {
    // 曝光大数据统计
  },
  methods: {
    showShopImage(e) {
      const current = e.currentTarget.dataset.src
      if (current) {
        uni.previewImage({
          current,
          // 当前显示图片的http链接
          urls: [current] // 需要预览的图片http链接列表
        })
      }
    },
    goJump(e) {
      this.$emit('goJump', e)
    },
    closeTip() {
      this.$emit('closeTip')
    }
  }
}
</script>

<style lang="scss" scoped>
.shop {
  background: #fff;
  border-radius: 24rpx;
  overflow: hidden;
  padding-left: 28rpx;
  .shop-title {
    height: 96rpx;
    box-sizing: border-box;
    font-size: 28rpx;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #333333;
    padding: 28rpx 0;
    border-bottom: 1rpx solid #ededed;
  }
  &.pad-bottom {
    padding-bottom: 20rpx;
  }

  .shop-list {
    padding: 0 0 20rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    .item {
      width: 100%;
      position: relative;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      margin-top: 20rpx;
      .img-box {
        display: inline-block;
        position: relative;
        width: 132rpx;
        height: 132rpx;
        overflow: hidden;
        background: #d8d8d8;
        border-radius: 10rpx;
        .img {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          transform: translate(-50%, -50%);
        }
      }

      .info {
        flex: 1;
        height: 132rpx;
        font-size: 28rpx;
        color: #333;
        box-sizing: border-box;
        padding: 20rpx 0 20rpx 20rpx;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        .name {
          height: 32rpx;
          font-size: 32rpx;
          font-family: PingFangSC-Medium, PingFang SC;
          font-weight: 500;
          color: #333333;
          line-height: 32rpx;
        }

        .money {
          display: flex;
          align-items: center;
          height: 38rpx;
          font-size: 32rpx;
          color: #666666;
          line-height: 38rpx;
        }
        .moneyCode {
          font-size: 24rpx;
        }
      }
    }
    .empty-img {
      width: 200rpx;
      height: 200rpx;
      margin-top: 12rpx;
    }
    .empty-tips {
      margin-top: 20rpx;
      height: 34rpx;
      font-size: 26rpx;
      color: #666666;
      line-height: 34rpx;
      margin-bottom: 4rpx;
    }
  }
}
</style>
