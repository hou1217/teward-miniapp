<template>
  <view class="setSendCodeManage">
    <!-- 寄 -->
    <i-address-card class="send" :address="send" @info="toEditSendInfo" @book="toSendAddressBook" />
    <view class="goodsInfo">
      <view class="info" @tap.stop.prevent="showGoods">
        <text class="label">物品信息</text>
        <text class="service name ellipsis-1">
          {{ title || '' }}
        </text>
        <i-icon type="enter" :size="40" color="#999" style="display: flex" />
      </view>
    </view>
    <i-popup
      borderStyle="border-radius: 16rpx 16rpx 0 0"
      :show="goodsVisible"
      position="bottom"
      @touchmove.native.stop.prevent="onTouchMove"
      @close="closeGoods"
    >
      <view class="goods-popup">
        <view class="title">
          <text>物品信息</text>
          <i-icon class="close-btn" type="close" color="#333" :size="40" @tap.native.stop.prevent="closeGoods" />
        </view>
        <view class="goods-type">
          <view class="label">物品信息</view>
          <view class="goods-type-list">
            <view
              v-for="(item, index) in goodsTypeList"
              :key="index"
              :class="currentGoodsType === index ? 'goods-type-item-selected' : 'goods-type-item'"
              @tap.stop.prevent="onChangeGoodsType(index)"
            >
              {{ item }}
            </view>
          </view>
          <input
            v-if="currentGoodsType === 5"
            class="goods-type-input"
            maxlength="25"
            placeholder="请输入物品类型"
            placeholder-class="tip1"
            :focus="otherGoodsTypeFocus"
            :value="title"
            type="text"
            confirm-type="done"
          />
        </view>

        <view class="confirm-btn"><view class="confirm" @tap.stop.prevent="onConfirm">确认</view></view>
      </view>
    </i-popup>
  </view>
</template>

<script>
import iPopup from '@/components/popup/index'
import iIcon from '@/components/icon/index'
import iAddressCard from '../../../components/addressCard/index'

export default {
  components: {
    iPopup,
    iIcon,
    iAddressCard
  },
  props: {
    info: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      send: {},
      goodsVisible: false,
      goodsTypeList: ['文件', '数码产品', '生活用品', '服饰', '食品', '其他'],
      currentGoodsType: 2,
      title: '',
      otherGoodsTypeFocus: false
    }
  },
  methods: {
    onConfirm() {},
    onChangeGoodsType(index) {
      this.currentGoodsType = index
      this.title = index === 5 ? '' : this.goodsTypeList[index]
      this.otherGoodsTypeFocus = true
    },
    // 关闭物品信息弹窗
    closeGoods() {
      this.setData({
        goodsVisible: false
      })
    },
    // 打开物品信息弹窗
    showGoods() {
      let currentGoodsType = this.goodsTypeList.indexOf(this.title)

      if (currentGoodsType === -1) {
        currentGoodsType = 5
      }
      this.setData({
        currentGoodsType,
        goodsVisible: true
      })
    },
    /**
     * 跳转到编辑寄件人信息页面
     */
    toEditSendInfo() {
      console.log(this.send)
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
      })
    },
    /**
     * 跳转到寄件人地址簿页面
     */
    async toSendAddressBook() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=1&address=${encodeURIComponent(
          JSON.stringify(this.send)
        )}`
      })
    },
    async handleUserAuth() {
      const loginRes = await this.$handleUserLogin()
      return loginRes
    }
  }
}
</script>

<style scoped lang="scss">
.setSendCodeManage {
  padding: 20rpx;
  .send {
    margin: 20rpx 0;
  }
  .goods-popup {
    background-color: #f2f2f2;
    .confirm-btn {
      width: 100%;
      padding: 24rpx 30rpx 50rpx;
      background-color: #ffffff;
    }
    .title {
      color: #333;
      font-size: 32rpx;
      font-weight: 500;
      text-align: center;
      padding: 37rpx 0;
      background-color: #fff;
      position: relative;
      border-radius: 16rpx 16rpx 0px 0px;
      .close-btn {
        position: absolute;
        top: 30rpx;
        left: 30rpx;
      }
    }

    .input {
      height: 112rpx;
      padding: 10rpx 30rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #333;
      font-size: 28rpx;
      background-color: #fff;
    }
    .goods-type {
      padding: 0 30rpx 0 30rpx;
      background-color: #fff;
    }

    .goods-type-list {
      padding: 40rpx 0 22rpx 0;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
    }

    .goods-type-item {
      width: 210rpx;
      height: 66rpx;
      line-height: 66rpx;
      text-align: center;
      border: 2rpx solid #999;
      border-radius: 10rpx;
      color: #999;
      font-size: 28rpx;
      margin-bottom: 28rpx;
    }

    .goods-type-item-selected {
      width: 210rpx;
      height: 66rpx;
      line-height: 66rpx;
      text-align: center;
      border: 2rpx solid #0659ee;
      background-color: #d8eafe;
      border-radius: 10rpx;
      color: #0659ee;
      font-size: 28rpx;
      margin-bottom: 28rpx;
    }

    .goods-type-input {
      padding-bottom: 10rpx;
      border-bottom: 2rpx solid #d9d9d9;
      color: #333;
      font-size: 28rpx;
    }

    .confirm {
      width: 690rpx;
      height: 80rpx;
      line-height: 80rpx;
      background-color: #0659ee;
      border-radius: 10rpx;
      color: #fff;
      font-size: 32rpx;
      text-align: center;
    }
  }
}
</style>
