<template>
  <view v-if="mobileSwitch" class="mobile-popup">
    <view class="mobile-popup-content">
      <view class="content-box">
        <view class="mobile-popup-title">手机号验证</view>
        <view class="mobile-popup-description">为保障您的账号信息安全，请验证后继续充值</view>
        <view type="text" disabled="true" class="mobile-text">{{ item.mobilePhone }}</view>
        <view class="code-box mb">
          <input v-model="imgCode" type="text" class="code-text" placeholder="请输入图形验证码" />
          <image :src="imgData.image" class="code-img" @tap="getImgCode" />
        </view>
        <view class="code-box">
          <input v-model="smsCode" type="text" class="code-text" placeholder="请输入短信验证码" />
          <view v-if="smsSwtich" class="code-btn" @tap="getSmsCode">获取短信验证码</view>
          <view v-else class="code-btn gray">{{ smsNum }}</view>
        </view>
      </view>
      <view class="btn-box">
        <view
          class="btn border"
          @tap="
            () => {
              mobileSwitch = false
            }
          "
          >取消
        </view>
        <view class="btn blue" :class="{ gray: isGray }" @tap="codeSubmit">确认</view>
      </view>
    </view>
  </view>
</template>
<script>
import {
  getGraphicVerificationCodeCommon,
  getSmsCodeCommon,
  smsCheck,
  sendSmsByEOrder,
  checkSmsByEOrder
} from '../../../../../utils/service'

export default {
  props: {
    type: {
      type: String,
      default: ''
    },
    item: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      mobileSwitch: false,
      smsNum: 60, // 倒计时秒数
      smsTimer: null, // 倒计时计时器
      smsSwtich: true, // 短信验证码按钮可用状态
      smsCode: '', // 短信验证码
      smsData: {},
      imgCode: '', // 图片验证码
      imgData: {},
      isGray: true // 按钮置灰
    }
  },
  methods: {
    // 打开弹框
    open() {
      this.mobileSwitch = true
      this.getImgCode()
    },
    // 关闭弹框
    close() {
      this.smsCode = ''
      this.imgCode = ''
      this.mobileSwitch = false
    },
    // 获取图形验证码
    async getImgCode() {
      const res = await getGraphicVerificationCodeCommon({})
      if (res.result && res.result.image && res.result.picId) {
        this.imgData = res.result
      }
    },
    // 获取短信验证码
    async getSmsCode() {
      if (!this.imgCode) {
        uni.showToast({
          title: '请输入图形验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.item.mobilePhone) {
        let params
        let res
        console.log(this.type, 'type')
        // 发送验证码 - 自填手机号
        if (this.type === 'mobile') {
          params = {
            picId: this.imgData.picId,
            picCode: this.imgCode,
            mobile: this.item.mobilePhone
          }
          res = await getSmsCodeCommon(params)
          if (res.status) {
            uni.showToast({
              title: '验证码发送成功',
              icon: 'none',
              mask: true
            })
            this.countdown()
          } else {
            uni.showToast({
              title: '验证码发送失败，请重试',
              icon: 'none',
              mask: true
            })
          }
        }
        // 发送验证码 - 面单手机号
        if (this.type === 'sheet') {
          params = {
            picId: this.imgData.picId,
            picCode: this.imgCode,
            siteCode: this.item.siteCode,
            sheetAccount: this.item.eleNo
          }
          res = await sendSmsByEOrder(params)
        }
        if (res.status) {
          uni.showToast({
            title: '验证码发送成功',
            icon: 'none',
            mask: true
          })
          this.isGray = false
          this.countdown()
        } else {
          this.getImgCode()
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      } else {
        uni.showToast({
          title: '未获取到手机号',
          icon: 'none',
          mask: true
        })
      }
    },
    // 倒计时
    countdown() {
      this.smsSwtich = false
      this.smsTimer = setInterval(() => {
        if (this.smsNum > 0) {
          this.smsNum -= 1
        } else {
          this.smsSwtich = true
          clearInterval(this.smsTimer)
          this.smsNum = 60
        }
      }, 1000)
    },
    // 提交
    async codeSubmit() {
      if (!this.smsCode) {
        uni.showToast({
          title: '请输入短信验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      let params
      let res
      // 发送验证码 - 自填手机号
      if (this.type === 'mobile') {
        params = {
          mobile: this.item.mobilePhone,
          code: this.smsCode
        }
        res = await smsCheck(params)
      }
      // 发送验证码 - 面单手机号
      if (this.type === 'sheet') {
        params = {
          code: this.smsCode,
          siteCode: this.item.siteCode,
          sheetAccount: this.item.eleNo
        }
        res = await checkSmsByEOrder(params)
      }
      if (res.status) {
        uni.showToast({
          title: '验证成功',
          icon: 'none',
          mask: true
        })
        this.smsSwtich = true
        clearInterval(this.smsTimer)
        this.smsNum = 60
        this.mobileSwitch = false
        this.$emit('success')
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    }
  }
}
</script>
<style lang="scss">
.mobile-popup {
  width: 100%;
  height: 100%;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 11;
  background: rgba(0, 0, 0, 0.7);
  .mobile-popup-content {
    width: 630rpx;
    background: #fff;
    position: absolute;
    left: 50%;
    top: 50%;
    margin-left: -315rpx;
    margin-top: -340rpx;
    border-radius: 16rpx;
    .content-box {
      padding: 40rpx 60rpx;
      box-sizing: border-box;
      border-bottom: 1px solid #e6e6e6;
      color: #333;
      .mobile-popup-title {
        text-align: center;
        font-size: 36rpx;
        line-height: 40rpx;
        margin-bottom: 40rpx;
        font-weight: bold;
      }
      .mobile-popup-description {
        font-size: 30rpx;
        line-height: 42rpx;
        margin-bottom: 10rpx;
      }
      .mobile-text {
        border: 1px solid #e5e5e5;
        background: #f6f6f6;
        color: #ccc;
        font-size: 30rpx;
        line-height: 70rpx;
        height: 70rpx;
        margin-bottom: 30rpx;
        padding: 0 20rpx;
        box-sizing: border-box;
        border-radius: 4rpx;
      }
      .code-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .code-text {
          width: 270rpx;
          height: 70rpx;
          line-height: 70rpx;
          border: 1px solid #e5e5e5;
          padding: 0 20rpx;
          box-sizing: border-box;
          border-radius: 4rpx;
        }
        .code-img {
          flex: 1;
          margin-left: 20rpx;
          max-height: 70rpx;
        }
        .code-btn {
          flex: 1;
          margin-left: 20rpx;
          height: 70rpx;
          line-height: 70rpx;
          color: #0659ee;
          border: 1px solid #0659ee;
          text-align: center;
          font-size: 30rpx;
          box-sizing: border-box;
          border-radius: 4rpx;
          &.gray {
            border: 1px solid #e5e5e5;
            color: #e5e5e5;
          }
        }
        &.mb {
          margin-bottom: 30rpx;
        }
      }
    }
    .btn-box {
      height: 100rpx;
      display: flex;
      justify-content: space-between;
      .btn {
        width: 50%;
        line-height: 100rpx;
        text-align: center;
        font-size: 36rpx;
        &.border {
          border-right: 1px solid #e5e5e5;
        }
        &.blue {
          color: #0659ee;
        }
        &.gray {
          background: #ccc;
          color: #fff;
          pointer-events: none;
        }
      }
    }
  }
}
</style>
