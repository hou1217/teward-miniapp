<template>
  <view class="verify-goods">
    <view class="flexRowBetween mrHor28 billInfo">
      <view><text>运单号： 324324324</text></view>
      <view>售后编号：32432423432</view>
    </view>
    <scroll-view :style="{ height: expend ? '90vh' : '40vh' }" scroll-y>
      <view style="padding-bottom: 300rpx">
        <view v-for="(item, index) in goodList" :key="index" class="after-sale-card">
          <!-- 头部信息 -->

          <!-- 商品信息区 -->
          <view class="product-info">
            <!-- 商品图片 -->
            <view class="picture-container">
              <image
                :src="
                  'https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:6c3d4036f98f4c149ae371e860b9702d.png'
                "
                class="product-thumb"
                mode="aspectFill"
              />
            </view>

            <!-- 文字信息 -->
            <view class="text-info">
              <view class="product-name">{{}}</view>
              <view class="meta-info">
                <text class="after-sale-no">售后编号：</text>
              </view>
            </view>
          </view>

          <!-- 底部操作栏 -->
          <view class="action-bar">
            <view class="flexRowBetween">
              <text class="input-txt">收货商品数量</text
              ><number-counter
                :max="10"
                :value="item.goodNum"
                @change="val => onGoodNumChange(val, index)"
              ></number-counter>
            </view>
            <view class="flexRowBetween">
              <text class="input-txt">次品数量</text
              ><number-counter
                :max="10"
                :value="item.defNum"
                @change="val => onDefNumChange(val, index)"
              ></number-counter>
            </view>
          </view>
        </view>
      </view>
    </scroll-view>
    <view class="footer">
      <view class="btn remark-btn wt200 mr32" @click="onCancel">取消</view>
      <view class="btn refund-btn" @click="onfinish">验货完成</view>
    </view>
  </view>
</template>
<script>
import numberCounter from './numberCounter.vue'

export default {
  components: {
    numberCounter
  },
  props: {
    expend: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      goodNum: 0,
      goodList: [{}, {}, {}, {}]
    }
  },
  methods: {
    onCancel() {
      this.$emit('cancel')
    },
    onGoodNumChange(num, index) {
      console.log(num)
      this.goodList[index].goodNum = num
    },
    onDefNumChange(num, index) {
      this.goodList[index].defNum = num
    },
    emitStopScan(status) {
      this.$emit('stopScan', status)
    },
    onfinish() {
      const validNull = this.goodList.every(item => item.goodNum == 0)
      if (validNull) {
        uni.showToast({
          title: '数入'
        })
        return
      }
      try {
      } finally {
        this.emitStopScan(false)
      }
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
    margin-bottom: 16rpx;
  }
  .flexRowBetween {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
  .after-sale-card {
    background: #ffffff;
    border-radius: 24rpx;
    padding: 16rpx 24rpx;
    margin: 0 20rpx 16rpx 20rpx;

    .product-info {
      display: flex;
      margin-bottom: 16rpx;
      align-items: center;

      .picture-container {
        width: 126rpx;
        height: 126rpx;
        position: relative;
        display: flex;
        justify-content: center;
        margin-right: 16rpx;
      }

      .product-thumb {
        width: 126rpx;
        height: 126rpx;
        border-radius: 20rpx;
      }

      .text-info {
        flex: 1;
        box-sizing: border-box;
        background-color: #f2f3f5;
        padding: 20rpx;
        border-radius: 20rpx;
        position: relative;
        .product-name {
          font-size: 28rpx;
          font-weight: bold;
          color: #1f2835;
          line-height: 1.4;
          display: -webkit-box;
        }

        .meta-info {
          margin-top: 10rpx;
          display: flex;
          align-items: center;
          .after-sale-no {
            color: #999;
            font-size: 24rpx;
            margin-right: 16rpx;
          }
        }
      }
    }

    .action-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .input-txt {
        color: #1f2835;
        font-size: 24rpx;
        margin-right: 12rpx;
      }
    }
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
