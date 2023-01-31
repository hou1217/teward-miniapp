<template>
  <view class="formwrap">
    <view class="formtitle">中通{{ siteInfoCO.siteName }}网点为您分享了一个客户名片</view>
    <view class="formdetail"
      >由于您当前登录的手机号和预留的手机号不一致，为了您的账号与资产安全，请先进行安全校验， 方可查看详细信息！</view
    >
    <view class="inputwrap">
      <view class="inoutname">
        <text>手机号</text>
      </view>
      <view class="input">
        <text>{{ crmGrantMobile }}</text>
      </view>
    </view>
    <view class="inputwrap">
      <view class="inoutname">
        <text>图形验证码</text>
      </view>
      <view class="input">
        <view class="inputinner">
          <input v-model="imageCode" type="text" placeholder="请输入" />
        </view>
        <image :src="codeImage" class="codeImage" @tap="onChangeCodeImage" />
      </view>
    </view>
    <view class="inputwrap">
      <view class="inoutname">
        <text>短信验证码</text>
      </view>
      <view class="input">
        <view class="inputinner">
          <input v-model="authCode" type="text" placeholder="请输入" />
        </view>
        <text v-if="time === 60" class="mobilecheckcode" @tap="onGetMobileCode">获取验证码</text>
        <text v-else class="mobilecheckcode">{{ time }}s</text>
      </view>
    </view>
    <view class="submitbtn" @tap="onSubmit">提交</view>
  </view>
</template>
<script>
import { getGraphicVerificationCodeCommonApi } from '@/utils/service'
import { sendCrmGrantSmsApi, addCrmGrantPhoneApi } from '@/api/customerBusinessCard/index.js'

export default {
  props: {
    crmGrantMobile: {
      type: String,
      default: ''
    },
    shortLinkCode: {
      type: String,
      default: ''
    },
    siteInfoCO: {
      type: Object,
      default: () => {
        return {}
      }
    }
  },
  data() {
    return {
      codeImage: undefined,
      picId: undefined,
      imageCode: undefined,
      time: 60,
      timer: null,
      authCode: undefined
    }
  },
  mounted() {
    this.onChangeCodeImage()
  },
  methods: {
    // 点击更换图片验证码图片
    async onChangeCodeImage() {
      const { status, result, message } = await getGraphicVerificationCodeCommonApi({ type: 9 })
      if (status) {
        this.codeImage = result.image
        this.picId = result.picId
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
      }
    },
    async onGetMobileCode() {
      if (!this.imageCode) {
        uni.showToast({
          title: '请输入图片验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      const { status, message } = await sendCrmGrantSmsApi({
        type: 9,
        code: this.imageCode,
        shortLinkCode: this.shortLinkCode,
        picId: this.picId
      })
      if (!status) {
        this.onChangeCodeImage()
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
        return
      }
      this.time = 59
      this.timer = setInterval(() => {
        if (this.time > 0) {
          this.time--
        } else {
          this.time = 60
          clearInterval(this.timer)
        }
      }, 1000)
    },
    async onSubmit() {
      if (!this.authCode) {
        uni.showToast({
          title: '请输入短信验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      const { status, message } = await addCrmGrantPhoneApi({
        authCode: this.authCode,
        shortLinkCode: this.shortLinkCode
      })
      if (status) {
        uni.showToast({
          title: '提交成功',
          icon: 'none',
          mask: true
        })
        uni.navigateBack()
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.formwrap {
  width: 100%;
  padding: 64rpx 48rpx 0;
  box-sizing: border-box;
  .formtitle {
    font-size: 32rpx;
    font-weight: bold;
    color: #333333;
    line-height: 50rpx;
  }
  .formdetail {
    width: 100%;
    font-size: 28rpx;
    color: #999999;
    line-height: 50rpx;
    margin: 16px 0 72rpx;
  }
  .inputwrap {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #e6e6e6;
    .inoutname {
      width: 202rpx;
      display: flex;
      justify-content: flex-start;
      align-items: center;
      text {
        font-size: 28rpx;
        font-weight: bold;
        color: #333333;
      }
    }
    .input {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 450rpx;
      padding: 30rpx 0;
      .inputinner {
        width: 290rpx;
        input {
          width: 16prx;
          height: 50rpx;
          font-size: 32rpx;
          color: #333333;
        }
      }
      .mobilecheckcode {
        font-size: 28rpx;
        color: #0a59ee;
        line-height: 50rpx;
      }
      .codeImage {
        width: 188rpx;
        height: 68rpx;
      }
    }
  }
  .submitbtn {
    width: 600rpx;
    height: 88rpx;
    line-height: 88rpx;
    background: #0a59ee;
    border-radius: 44rpx;
    font-size: 32rpx;
    color: #ffffff;
    text-align: center;
    margin: 280rpx auto 0;
  }
}
</style>
