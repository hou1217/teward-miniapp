<template>
  <uni-popup ref="goodsPopup" type="bottom" :mask-click="true" :returnClose="true" zIndex="9" @close="closeEmit">
    <view class="pop-container">
      <view class="pop-header flexRowCenter">
        <text>商品编码: 751688650333 配到以下多个商品，请确认正确的商品?</text>
        <cover-image
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:4d295b684420413389147735f40167ba.png"
          class="close-ic"
          @click="close"
        />
      </view>
      <view class="pop-content">
        <scroll-view scroll-y>
          <view>
            <view
              v-for="(item, index) in list"
              :key="index"
              class="card flexRowCenter"
              :class="item.checked && 'checked'"
              @click="onSelect"
            >
              <img
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:65e94107535c45568a9a573b6cea1a62.png"
                class="card-img"
              />
              <view class="card-right">
                <view class="product-name">dadsadasdsadsadasdsdas电视看能否撒毒奶粉</view>
                <view class="spec">颜色分类：{{ item.skuPropertiesName || '' }}</view>
                <text class="after-sale-no">商品编号：{{ item.shopOwnerSkuCode || '' }}</text>
              </view>
            </view>
            <view class="card flexRowCenter">
              <img
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:65e94107535c45568a9a573b6cea1a62.png"
                class="card-img"
              />
              <view class="card-right">
                <view class="product-name">dadsadasdsadsadasdsdas电视看能否撒毒奶粉</view>
                <view class="spec">颜色分类：亮粉X2</view>
                <text class="after-sale-no">商品编号：2345456777788888</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
      <view class="pop-footer"></view>
    </view>
  </uni-popup>
</template>
<script>
export default {
  filters: {
    goodName(val) {
      if (val && val.length) {
        return val && val[0].title && val[0].title.length > 17 ? `${val[0].title.slice(0, 17)}...` : val[0].title
      }
      return '未知商品'
    }
  },
  props: {
    list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {}
  },
  methods: {
    // 打开弹框
    open() {
      this.$refs.goodsPopup.open()
      this.$emit('openModal')
    },
    // 关闭弹框
    close() {
      this.$refs.goodsPopup.close()
      this.$emit('closeModal')
    },
    onSelect(index) {
      this.$set(this.list[index], 'checked', !this.list[index].checked)
    }
  }
}
</script>
<style lang="scss" scoped>
.pop-container {
  width: 100%;
  height: 70vh;
  background-color: #fff;
  position: relative;
  border-top-left-radius: 20rpx;
  border-top-right-radius: 20rpx;

  .flexRowCenter {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .pop-header {
    height: 160rpx;
    border-top-left-radius: 20rpx;
    border-top-right-radius: 20rpx;
    position: relative;
    font-size: 32rpx;
    font-weight: 500;
    color: #303133;
    padding-inline: 32rpx;

    .close-ic {
      width: 60rpx;
      height: 45rpx;
    }
  }
  .pop-content {
    height: 855rpx;
    background-color: #f2f3f5;
    padding: 0 24rpx;
    .card {
      background-color: #fff;
      padding: 23rpx 16rpx;
      border-radius: 24rpx;
      margin-top: 16rpx;

      &.checked {
        border: 1px solid #006aff;
      }
      .card-img {
        width: 126rpx;
        height: 126rpx;
        border-radius: 20rpx;
      }
      .card-right {
        display: flex;
        flex-direction: column;
        margin-left: 16rpx;

        .product-name {
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
          line-height: 1.4;
          display: -webkit-box;
        }
        .spec {
          color: #1f2835;
          font-size: 24rpx;
          margin-bottom: 6rpx;
        }
        .after-sale-no {
          margin-block: 6rpx;
          color: #999da3;
          font-size: 24rpx;
          margin-right: 16rpx;
        }
      }
    }
  }
  .pop-footer {
    height: calc(env(safe-area-inset-bottom) + 120rpx);
    width: 100%;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: space-between;
    padding: 20rpx 32rpx 20rpx 32rpx;
    box-sizing: border-box;
    background: white;
    z-index: 3;
    padding-bottom: constant(safe-area-inset-bottom); /* 兼容 iOS < 11.2 */
    padding-bottom: env(safe-area-inset-bottom);
  }
}
</style>
