<!--绑定电子面单-->
<template>
  <view class="scan-code-recharge-bind-wrap">
    <recharge-header :site-name="siteName" />
    <view class="scan-code-recharge-bind-content">
      <view class="scan-code-recharge-bind-content__title">短信验证</view>
      <view class="scan-code-recharge-bind-content__item phone radius">
        {{ mobile }}
      </view>
      <view class="scan-code-recharge-bind-content__item image-code">
        <view class="input-wrap radius">
          <input
            v-model="imageCode"
            placeholder="请输入图形验证码"
            maxlength="4"
            placeholder-style="color: #999DA3; font-size: 28rpx;"
          />
        </view>
        <view class="ver-pic-image radius radius-plain">
          <image mode="scaleToFill" :src="verImage" @tap="getVerImage"></image>
        </view>
      </view>
      <view class="scan-code-recharge-bind-content__item sms-code">
        <view class="input-wrap radius">
          <input
            v-model="smsCode"
            type="number"
            maxlength="6"
            placeholder="请输入验证码"
            placeholder-style="color: #999DA3; font-size: 28rpx;"
          />
        </view>
        <view v-if="time2 === 60" class="btn radius radius-plain" @click="getSmsCode">
          获取验证码
        </view>
        <view v-else class="btn radius radius-plain"> {{ time2 }}s </view>
      </view>
      <view class="scan-code-recharge-bind-content__tips">为确保您的面单账号等信息安全，首次充值需短信验证</view>
      <view class="scan-code-recharge-bind-content__submit" :class="calCanSubmit ? '' : 'is-disabled'" @click="onSubmit"
        >一键验证</view
      >
    </view>
  </view>
</template>

<script>
import RechargeHeader from './components/header'
import { sendSmsByEOrder, checkSmsByEOrder, getGraphicVerificationCodeCommon } from '@/api/buySheet/buySheet'
import { isBlank, makePhoneCall } from '@/utils/util'
import { qrcodeMixin } from '../mixins/qrcodeMixin'

const app = getApp()
export default {
  name: 'ScanCodeRechargeBind',
  components: {
    RechargeHeader
  },
  mixins: [qrcodeMixin],
  data() {
    return {
      siteCode: '',
      siteName: '',
      sheetCode: '',
      mobile: '',
      siteManagerMobile: '',
      shopName: '',
      customerName: '',
      picId: '',
      imageCode: '',
      smsCode: '',
      verImage: '',
      //
      time2: 60,
      timer2: null,
      rechargeScene: ''
    }
  },
  computed: {
    calCanSubmit() {
      return this.imageCode && this.smsCode
    }
  },
  onLoad(options = {}) {
    app.globalData.zcatTrack('面单充值分享二维码-安全验证', '浏览')
    this.mobile = options.mobile || ''
    this.sheetCode = options.sheetCode || ''
    this.siteName = options.siteName || ''
    this.siteCode = options.siteCode || ''
    this.siteManagerMobile = options.siteManagerMobile || ''
    this.shopName = options.shopName || ''
    this.customerName = options.customerName || ''
    this.rechargeScene = options.rechargeScene || ''
    this.getVerImage()
    const that = this
    if (!options.mobile || options.mobile === '') {
      uni.showModal({
        title: '温馨提示',
        content:
          '为保障您的信息安全，此处需要进行短信验证，请联系网点在【客户管理系统-客户面单管理】中补充联系人方式，以便验证',
        confirmColor: '#0659EE',
        confirmText: '联系网点',
        showCancel: false,
        success(res) {
          if (res.confirm) {
            if (that.siteManagerMobile) {
              makePhoneCall(that.siteManagerMobile)
            } else {
              uni.showToast({
                title: '未查询到网点联系电话，请您线下联系网点',
                icon: 'none'
              })
            }
          }
        }
      })
    }
  },
  onUnload() {},
  methods: {
    getVerImage() {
      getGraphicVerificationCodeCommon({}).then(res => {
        if (res.status) {
          this.verImage = res.result.image
          this.picId = res.result.picId
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    async getSmsCode() {
      if (isBlank(this.mobile)) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!this.imageCode) {
        uni.showToast({
          title: '请输入图片验证码',
          icon: 'none',
          mask: true
        })
        return
      }

      uni.showLoading({
        title: '发送中...',
        mask: true
      })

      const res = await sendSmsByEOrder({
        picId: this.picId,
        picCode: this.imageCode,
        siteCode: this.siteCode,
        sheetAccount: this.sheetCode
      })
      uni.hideLoading()
      if (res.status) {
        this.time2 = 59
        this.timer2 = setInterval(() => {
          if (this.time2 > 0) {
            this.time2--
          } else {
            this.time2 = 60
            if (this.timer2) {
              clearInterval(this.timer2)
              this.timer2 = undefined
            }
          }
        }, 1000)
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        this.getVerImage()
      }
    },
    onSubmit() {
      if (!this.calCanSubmit) return
      app.globalData.zcatTrack('面单充值分享二维码-安全验证', '一键验证')
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      checkSmsByEOrder({
        code: this.smsCode,
        siteCode: this.siteCode,
        sheetAccount: this.sheetCode
      })
        .then(res => {
          if (res.status) {
            uni.showToast({
              title: '验证成功',
              icon: 'none',
              mask: true
            })
            if (this.timer2) {
              clearInterval(this.timer2)
              this.timer2 = undefined
            }
            this.getPrice()
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .finally(() => {
          uni.hideLoading()
        })
    }
  }
}
</script>

<style scoped lang="scss">
.scan-code-recharge-bind-wrap {
  width: 100vw;
  height: 100vh;
  letter-spacing: 0px;
  background-color: white;
  .scan-code-recharge-bind-content {
    position: relative;
    width: 100%;
    box-sizing: border-box;
    padding: 0 40rpx;
    border-radius: 40rpx;
    margin-top: -40rpx;
    z-index: 2;
    background: #ffffff;
    .radius {
      overflow: hidden;
      border-radius: 46rpx;
      background: #f2f3f5;
      box-sizing: border-box;
      padding-left: 60rpx;
      padding-right: 30rpx;
      display: flex;
      align-items: center;
      color: #999da3;
      &.radius-plain {
        background: white;
        border: 2rpx solid #dcdfe6;
        padding: 0;
      }
      input {
        background: #f2f3f5;
      }
    }
    .scan-code-recharge-bind-content__title {
      color: #006aff;
      font-size: 34rpx;
      font-weight: 500;
      line-height: 41rpx;
      padding-top: 80rpx;
      margin-bottom: 79rpx;
    }
    .scan-code-recharge-bind-content__item {
      height: 92rpx;
      display: flex;
      align-items: center;
      &:not(.sms-code) {
        margin-bottom: 52rpx;
      }
      &.phone {
      }
      &.image-code {
        .input-wrap {
          height: 92rpx;
        }
        .ver-pic-image {
          margin-left: 20rpx;
          width: 272rpx;
          height: 92rpx;
          image {
            width: 100%;
            height: 100%;
          }
        }
      }
      &.sms-code {
        .input-wrap {
          height: 92rpx;
        }
        .btn {
          margin-left: 20rpx;
          width: 272rpx;
          height: 92rpx;
          font-size: 28rpx;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #006aff;
        }
      }
    }
    .scan-code-recharge-bind-content__tips {
      margin-top: 40rpx;
      line-height: 42rpx;
      font-size: 28rpx;
      color: #999da3;
      text-wrap: nowrap;
    }
    .scan-code-recharge-bind-content__submit {
      margin-top: 79rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 92rpx;
      border-radius: 46rpx;
      background: #006aff;
      color: #ffffff;
      font-size: 32rpx;
      font-weight: 500;
      line-height: 92rpx;
      &.is-disabled {
        background: #a0cfff;
      }
    }
  }
}
</style>
