<template>
  <view class="return-to-order">
    <scroll-view scroll-y="true" class="return-wrap">
      <view class="return-area">
        <view class="return-header">
          <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/photo.png" class="photo-image" />
          <view class="return-header-text">【葵花旗舰店】邀请您填写退货信息</view>
        </view>
        <view class="input-wrap">
          <view class="input-area">
            <input v-model="id" class="id-input" placeholder="填写原购物订单号或运单号，可快速识别退货" />
            <view class="search-btn">确定</view>
          </view>
        </view>
        <view class="send-wrap">
          <view class="send-area">
            <image src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/send.png" class="send-icon" />
            <view v-if="!send" class="no-send-text">请填写上门取件地址<text class="important">*</text></view>
            <view v-else class="has-send">
              <view class="send-info">
                <view class="send-name">退货仓</view>
                <view class="send-mobile">186****1756</view>
              </view>
              <view class="send-address">上海市青浦区华新镇华南路555号B栋</view>
            </view>
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/rectangle.png"
              class="rectangle-icon"
            />
            <view class="address-book-btn" @tap="goSendBook">地址簿</view>
          </view>
        </view>
        <view class="receive-wrap">
          <view class="receive-area">
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/recieve.png"
              class="receive-icon"
            />
            <view class="has-receive">
              <view class="receive-info">
                <view class="receive-name">退货仓</view>
                <view class="receive-mobile">186****1756</view>
              </view>
              <view class="receive-address">上海市青浦区华新镇华南路555号B栋</view>
            </view>
          </view>
        </view>
        <view class="goods-wrap">
          <view class="left-text">商品信息</view>
          <view class="right-info" @tap="goObjectInfo">
            <view class="goods-text"> {{ getObjectInfo(goods) }}</view>
            <image
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-right-icon.png"
              class="right-icon"
          /></view>
        </view>
        <view class="remark-wrap">
          <view class="remark-title">备注信息</view>
          <view class="remark-area">
            <textarea
              v-model="remark"
              class="text-area-input"
              maxlength="50"
              placeholder-style="color:#B3BAC1"
              placeholder="留言给对方"
            ></textarea>
            <view class="input-number">{{ remark.length }}/50</view>
          </view>
        </view>
      </view>
    </scroll-view>
    <view class="bottom">
      <view class="submit-box">
        <view class="primary-btn">立即下单</view>
      </view>
    </view>
  </view>
</template>
<script>
export default {
  name: 'index',
  data() {
    return {
      id: '',
      send: {},
      goods: {
        goodsType: '生活用品',
        // 物品类型
        packageCount: 1,
        // 数量
        weight: 1
      },
      remark: ''
    }
  },
  async onLoad(options) {
    await this.$handleUserLogin()
  },
  methods: {
    getSenderInfo(item) {
      this.$nextTick(() => {
        this.send = item
      })
    },
    goSendBook() {
      console.log('goSendBook')
      uni.navigateTo({
        url: '/pagesActivity/cSendAddressBook/sendAddressBook?mode=1'
      })
    },
    getObjectInfo(obj) {
      console.log('getObjectInfo====>', obj)
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = obj
      const str1 = `${packageCount}单 ${weight}kg ${goodsType}`
      const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
      const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
      const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
      return `${str1} ${str2} ${str3} ${str4}`
    },
    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
      const address = { ...this.goods }
      address.title = e.goodsType
      address.weight = e.weight
      address.goodsType = e.goodsType
      address.packageCount = e.packageCount
      address.daishouMoney = e.daishouMoney
      address.baojiaMoney = e.baojiaMoney
      address.daofuMoney = e.daofuMoney
      this.$nextTick(() => {
        this.goods = address
        console.log('this.goods===>', this.goods)
        this.$forceUpdate()
      })
    },
    goObjectInfo(e) {
      // 进入物品信息
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=returnOrder&address=${encodeURIComponent(
          JSON.stringify(this.goods)
        )}`
      })
    }
  }
}
</script>

<style scoped lang="scss">
.bottom {
  padding-bottom: env(safe-area-inset-bottom);
  background-color: #ffffff;
  .submit-box {
    margin: 0 auto;
    padding-top: 20rpx;
    width: 100%;
    .primary-btn {
      width: 685rpx;
      height: 88rpx;
      line-height: 88rpx;
      background: #006aff;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: bold;
      text-align: center;
      color: #ffffff;
      margin: 0 auto;
      &.disabled {
        opacity: 0.5;
      }
    }
  }
}
.return-to-order {
  background: #f3f6f9;
  height: 100vh;
  display: flex;
  flex-direction: column;
  .return-wrap {
    flex: 1;
    .return-area {
      padding: 0 24rpx;
    }
    .remark-wrap {
      margin-top: 24rpx;
      padding: 32rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      .remark-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #00162e;
        padding-bottom: 16rpx;
      }
      .remark-area {
        position: relative;
        .text-area-input {
          border-radius: 24rpx;
          background: #f6f8f9;
          padding: 24rpx 32rpx;
          height: 214rpx;
          font-size: 28rpx;
          width: calc(100% - 64rpx);
        }
        .input-number {
          position: absolute;
          bottom: 16rpx;
          right: 24rpx;
        }
      }
    }
    .goods-wrap {
      margin-top: 24rpx;
      padding: 0 32rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      display: flex;
      align-items: center;
      height: 112rpx;
      .left-text {
        font-size: 28rpx;
        font-weight: 600;
        color: #00162e;
      }
      .right-info {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        .goods-text {
          font-size: 28rpx;
          color: #1f2835;
          padding-right: 10rpx;
        }
        .right-icon {
          width: 36rpx;
          height: 36rpx;
        }
      }
    }
    .receive-wrap {
      margin-top: 24rpx;
      border-radius: 24rpx;
      background-color: #ffffff;
      height: 152rpx;
      display: flex;
      align-items: center;
      .receive-area {
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        width: 100%;
        .receive-icon {
          width: 44rpx;
          height: 44rpx;
        }
        .has-receive {
          padding-left: 24rpx;
          flex: 1;
          .receive-address {
            font-size: 24rpx;
            padding-top: 6rpx;
            color: #808080;
          }
          .receive-info {
            display: flex;
            align-items: center;
            .receive-name {
              font-size: 34rpx;
              font-weight: 600;
              color: #00162e;
            }
            .receive-mobile {
              font-size: 24rpx;
              padding-left: 10rpx;
              color: #808080;
            }
          }
        }
      }
    }
    .send-wrap {
      margin-top: 24rpx;
      border-radius: 24rpx;
      background: linear-gradient(180deg, #f6fcff 0%, #ffffff 39%, #ffffff 100%);
      box-sizing: border-box;
      border: 3rpx solid;
      border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
      height: 152rpx;
      display: flex;
      align-items: center;
      .send-area {
        padding: 0 32rpx;
        display: flex;
        align-items: center;
        width: 100%;
        .send-icon {
          width: 44rpx;
          height: 44rpx;
        }
        .has-send {
          padding-left: 24rpx;
          flex: 1;
          .send-address {
            font-size: 24rpx;
            padding-top: 6rpx;
            color: #808080;
          }
          .send-info {
            display: flex;
            align-items: center;
            .send-name {
              font-size: 34rpx;
              font-weight: 600;
              color: #00162e;
            }
            .send-mobile {
              font-size: 24rpx;
              padding-left: 10rpx;
              color: #808080;
            }
          }
        }
        .no-send-text {
          font-size: 34rpx;
          font-weight: 600;
          color: #00162e;
          padding-left: 24rpx;
          flex: 1;
          .important {
            color: #fa5549;
          }
        }
        .rectangle-icon {
          width: 2rpx;
          height: 25rpx;
        }
        .address-book-btn {
          font-size: 26rpx;
          font-weight: 600;
          padding-left: 24rpx;
          color: #00162e;
        }
      }
    }
    .input-wrap {
      border-radius: 24rpx;
      background: #ffffff;

      .input-area {
        padding: 32rpx 37rpx;
        display: flex;
        align-items: center;
        justify-content: space-between;
        .id-input {
          flex: 1;
          font-size: 24rpx;
        }
        .search-btn {
          font-size: 26rpx;
          color: #006aff;
          padding-left: 32rpx;
        }
      }
    }
    .return-header {
      display: flex;
      align-items: center;
      padding: 24rpx 0;
      .photo-image {
        width: 46rpx;
        height: 46rpx;
      }
      .return-header-text {
        font-size: 28rpx;
        padding-left: 8rpx;
        color: #00162e;
      }
    }
  }
}
</style>
