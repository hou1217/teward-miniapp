<template>
  <view class="formwrap">
    <view class="formtitle">中通{{ siteInfoCO.siteName }}网点为您分享了一个客户名片</view>
    <view class="formdetail"
      >由于您当前登录的手机号和预留的手机号不一致，为了您的账号与资产安全，请先进行安全校验， 方可查看详细信息！</view
    >
    <view class="inputwrap">
      <view class="inoutname">
        <text>手机号</text>
        <view class="zto-left-tips">
          <view v-if="isAccountTooltips" class="tool-tips">
            <view class="tool-content">
              <view class="tool-text">该手机号为网点分享客户名片时填写的手机号</view>
              <view class="tool-close" @tap="onCloseAccountToolTips"></view>
            </view>
            <view class="tool-arrow"></view>
          </view>
          <image
            mode="scaleToFill"
            class="zto-left-tips-image"
            src="https://fscdn.zto.com/fs41/M0B/22/66/CgRRbWOz1QKAERjqAAAIFfdEjuM470.png"
            @tap="onShowAccountToolTips"
          ></image>
        </view>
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
          <input
            v-model="imageCode"
            type="text"
            placeholder="请输入"
            cursor-spacing="80"
            placeholder-style="font-size:28rpx"
          />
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
          <input v-model="authCode" type="text" placeholder="请输入" placeholder-style="font-size:28rpx" />
        </view>
        <text v-if="time === 60" class="mobilecheckcode" @tap="onGetMobileCode">获取验证码</text>
        <text v-else class="mobilecheckcode">{{ time }}s</text>
      </view>
    </view>
    <view class="submitbtn" @tap="onSubmit">提交</view>
  </view>
</template>
<script>
import { sendCrmGrantSmsApi, addCrmGrantPhoneApi, getGraphicCodeApi } from '@/api/customerBusinessCard/index.js'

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
      authCode: undefined,
      isAccountTooltips: false
    }
  },
  mounted() {
    this.onChangeCodeImage()
  },
  methods: {
    // 点击更换图片验证码图片
    async onChangeCodeImage() {
      const { status, result, message } = await getGraphicCodeApi({ type: 9 })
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
      getApp().globalData.zcatTrack('客户名片信息-分享码验证', '提交')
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
          mask: true,
          duration: 3000
        })
        this.$emit('reloadPage')
      } else {
        uni.showToast({
          title: message,
          icon: 'none',
          mask: true,
          duration: 3000
        })
        this.onChangeCodeImage()
      }
    },
    onShowAccountToolTips() {
      this.isAccountTooltips = true
    },
    onCloseAccountToolTips() {
      this.isAccountTooltips = false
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
      .zto-left-tips {
        position: relative;
        .tool-tips {
          position: absolute;
          top: -110rpx;
          left: -40rpx;
          &.mobile-tool-tips {
            top: -90rpx;
          }
          .tool-content {
            width: 492rpx;
            padding: 15rpx 17rpx;
            font-size: 24rpx;
            background: rgba(0, 0, 0, 0.7);
            border-radius: 16rpx;
            font-weight: 400;
            color: #ffffff;
            display: flex;
            align-items: center;
            .tool-text {
              flex: 1;
            }
          }
          .tool-arrow {
            width: 0;
            height: 0;
            border: 10rpx solid transparent;
            border-top-color: rgba(0, 0, 0, 0.75);
            position: absolute;
            left: 50rpx;
          }
          .tool-close {
            width: 24rpx;
            height: 24rpx;
            background: url('https://fscdn.zto.com/fs21/M01/C5/5A/CgRRhWORzr-ADVRcAAACBcIKhHY573.png') no-repeat center;
            background-size: 100% 100%;
          }
        }

        .zto-left-tips-image {
          padding-left: 8rpx;
          width: 26rpx;
          height: 26rpx;
          display: block;
        }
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
