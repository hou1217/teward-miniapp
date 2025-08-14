<template>
  <uni-popup ref="goodsPopup" type="bottom" :mask-click="true" :returnClose="true" zIndex="9" @close="closeEmit">
    <view class="pop-container">
      <view class="pop-header flexRowCenter">
        <text>{{ scanTypeDesc }}: {{ scanCode }} 配到以下多个商品，请确认正确的商品?</text>
        <cover-image
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:4d295b684420413389147735f40167ba.png"
          class="close-ic"
          @click="close"
        />
      </view>
      <view class="pop-content">
        <scroll-view scroll-y style="height: 49vh;">
          <view class="scroll-inner">
            <view
              v-for="(item, index) in multList"
              :key="index"
              class="card flexRowCenter"
              :class="item.checked ? 'checked' : ''"
              @click="onSelect(index)"
            >
              <img
                :src="
                  item.picPath ||
                    'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:65e94107535c45568a9a573b6cea1a62.png'
                "
                class="card-img"
              />
              <view class="card-right">
                <view class="product-name">{{ item.title | goodName }}</view>
                <view class="spec">颜色分类：{{ item.skuPropertiesName || '' }}</view>
                <text class="after-sale-no">商品编号：{{ item.shopOwnerSkuCode || '' }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
      <view class="pop-footer">
        <view class="btn remark-btn wt200 mr32" @click="close">取消</view>
        <view class="btn refund-btn wt200" @click="confirm">确认</view>
      </view>
    </view>
  </uni-popup>
</template>
<script>
export default {
  filters: {
    goodName(val) {
      if (val && val.length) {
        return val && val.length > 17 ? `${val.slice(0, 17)}...` : val
      }
      return ''
    }
  },
  props: {
    list: {
      type: Array,
      default: () => []
    },
    scanTypeDesc: {
      type: String,
      default: ''
    },
    scanCode: {
      type: String || Number,
      default: ''
    }
  },
  data() {
    return {
      multList: []
    }
  },
  methods: {
    // 打开弹框
    open() {
      this.$emit('openModal')
      this.multList = this.list.map(item => {
        item.checked = false
        return item
      })

      this.$refs.goodsPopup.open()
    },
    // 关闭弹框
    close() {
      this.$refs.goodsPopup.close()
      this.$emit('closeModal')
    },
    confirm() {
      const selected = this.multList.find(item => item.checked)
      if (!selected) {
        uni.showToast({
          title: '请选择商品',
          icon: 'none'
        })
        return
      }
      this.$emit('onConfirm', selected)
      this.close()
    },
    onSelect(index) {
      this.multList = this.list.map(item => {
        item.checked = false
        return item
      })
      this.$set(this.multList[index], 'checked', true)
    }
  }
}
</script>
<style lang="scss" scoped>
.pop-container {
  width: 100%;
  height: 60vh;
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
    // height: 455rpx;
    background-color: #f2f3f5;
    padding: 0 24rpx;
    .scroll-inner {
      padding-bottom: 140rpx;
    }
    .card {
      background-color: #fff;
      padding: 23rpx 16rpx;
      border-radius: 24rpx;
      margin-top: 16rpx;
      box-sizing: border-box;

      &.checked {
        border: 1rpx solid #006aff;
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
        flex: 1;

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

    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: flex-end;
    padding: 20rpx 32rpx 20rpx 32rpx;
    box-sizing: border-box;
    background: white;
    z-index: 3;
    padding-bottom: constant(safe-area-inset-bottom); /* 兼容 iOS < 11.2 */
    padding-bottom: env(safe-area-inset-bottom);

    .wt200 {
      width: 200rpx;
    }
    .mr32 {
      margin-right: 32rpx;
    }

    .btn {
      height: 88rpx;
      padding: 0rpx 36rpx;
      border-radius: 50rpx;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 32rpx;
      border: 2rpx solid #e0e1e3;
      box-sizing: border-box;

      // 点击态效果
      &:active {
        opacity: 0.8;
        transform: scale(0.98);
      }
    }
    .remark-btn {
      border: 2rpx solid #e0e1e3; // 浅灰边框
      background: #ffffff;
      color: #1f2835;
    }

    .refund-btn {
      background: #006aff; // 品牌蓝色
      color: #ffffff;
      border: none;
    }
  }
}
</style>
