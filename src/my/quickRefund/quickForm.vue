<template>
  <view class="quickformwrap">
    <zto-name-input
      ref="ztoNameInput"
      v-model.trim="refundObj.goodsInfo"
      :isFocusName="focusObj.isFocusGoodsInfo"
      :title="'商品信息'"
      :placeholdStr="'填写运单号根据店铺授权自动带出'"
      :errName="errMsgObj.errGoodsInfo"
      :isShowClose="false"
    ></zto-name-input>
    <view v-if="showAccount" class="account">
      <view class="accountname">收款账户</view>
      <view class="accounttext">
        <view v-if="collectionAccount && collectionAccount.nickName" class="accountUser">
          <view class="accountinner">
            <image :src="collectionAccount.avatar" class="help-image" />
            <text>{{ collectionAccount.nickName }}（支付宝）</text>
          </view>
          <view class="accontalert">若需要修改，请到快递管家电脑端调整</view>
        </view>
        <view v-else class="noAccount">暂未配置，请到快递管家电脑端设置</view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    refundObj: {
      type: Object,
      default: () => {}
    },
    errMsgObj: {
      type: Object,
      default: () => {}
    },
    collectionAccount: {
      type: Object,
      default: () => {}
    },
    showAccount: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {}
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {},
  methods: {}
}
</script>
<style lang="scss">
.quickformwrap {
  .name-box {
    width: auto !important;
    flex: 1;
    .ibox-cont {
      width: 100% !important;
    }
  }
}
</style>
<style lang="scss" scoped>
.quickformwrap {
  width: 100%;
  .account {
    display: flex;
    align-items: flex-start;
    position: relative;
    .accountname {
      padding: 34rpx 0;
      height: 42rpx;
      line-height: 42rpx;
      width: 176rpx;
      font-size: 28rpx;
      color: #5c626c;
      margin-right: 10rpx;
    }
    .accounttext {
      width: auto;
      flex: 1;
      padding: 34rpx 0;
      max-height: 198rpx;
      font-size: 28rpx;
      line-height: 42rpx;
      font-weight: normal;
      color: #1f2835;
      box-sizing: border-box;
      .accountUser {
        width: 100%;
        .accountinner {
          width: 100%;
          display: flex;
          align-items: center;
          image {
            width: 38rpx;
            height: 38rpx;
            margin-right: 10rpx;
          }
          text {
            font-size: 28rpx;
            color: #1f2835;
          }
        }
        .accontalert {
          width: 100%;
          font-size: 24rpx;
          line-height: 32rpx;
          color: #c2c4c8;
          margin-top: 5rpx;
        }
      }
      .noAccount {
        width: 100%;
        font-size: 28rpx;
        color: #c2c4c8;
      }
    }
  }
}
</style>
