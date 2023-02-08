<template>
  <block>
    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.prevent="touchmove"
      @close="onCloseAuthPopup"
      @click-overlay="onCloseAuthPopup"
    >
      <view class="PrinterTotol">
        <view class="closePopup" @tap="onCloseAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button v-if="canIUseGetUserProfile" class="authWxLogin" lang="zh_CN" @tap="getUserProfile">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
        <button v-else class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
  </block>
</template>

<script>
import vanPopup from '@/components/popup/index'

export default {
  components: {
    vanPopup
  },
  props: {
    authVisible: {
      type: Boolean,
      default: false
    },
    canIUseGetUserProfile: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    onCloseAuthPopup() {
      this.$emit('onCloseAuthPopup')
    },
    getUserProfile(e) {
      this.$emit('getUserProfile', e)
    },
    getUserInfo(e) {
      this.$$emit('handleUserInfo', e)
    },
    touchmove() {}
  }
}
</script>

<style lang="scss" scoped>
.tab_empty {
  padding-top: 100rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  color: #999;
  line-height: 28rpx;

  .icon-empty {
    display: inline-block;
    width: 200rpx;
    height: 200rpx;
    background: url(https://fscdn.zto.com/fs21/M00/35/6A/CgRRhGFNaWKADJcoAACmLfaOt1w378.png) center center no-repeat;
    background-size: 100% 100%;
  }

  .icon-net-error {
    display: inline-block;
    width: 200rpx;
    height: 200rpx;
    background: url(https://fscdn.zto.com/fs21/M02/35/6A/CgRRhGFNaWKAHJraAADRH2w6S0k123.png) center center no-repeat;
    background-size: 100% 100%;
  }

  .refresh {
    display: inline-block;
    width: 326rpx;
    height: 80rpx;
    background: linear-gradient(139deg, #0659ee 0%, #0279ff 100%);
    border-radius: 42rpx;
    font-size: 32rpx;
    font-weight: bold;
    color: #fff;
    text-align: center;
    line-height: 80rpx;
    margin-top: 40rpx;
  }
}
</style>
<style lang="scss" scoped>
.popup {
  background: rgba(0, 0, 0, 0) !important;
}
.PrinterTotol {
  width: 100%;
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}
.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}
.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto;
}
.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}
</style>
