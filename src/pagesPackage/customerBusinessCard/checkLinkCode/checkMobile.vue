<template>
  <view class="formwrap">
    <view class="formtitle">中通{xx}网点为您分享了一个客户名片</view>
    <view class="formdetail"
      >由于您当前登录的手机号和预留的手机号不一致，为了您的账号与资产安全，请先进行安全校验， 方可查看详细信息！</view
    >
    <view class="inputwrap">
      <view class="inoutname">
        <text>手机号</text>
      </view>
      <view class="input">
        <text>182*****7890</text>
      </view>
    </view>
    <view class="inputwrap">
      <view class="inoutname">
        <text>图形验证码</text>
      </view>
      <view class="input">
        <view class="inputinner">
          <input type="text" placeholder="请输入" />
        </view>
        <image :src="codeImage" class="codeImage" @tap="changeCodeImage" />
      </view>
    </view>
    <view class="inputwrap">
      <view class="inoutname">
        <text>短信验证码</text>
      </view>
      <view class="input">
        <view class="inputinner">
          <input type="text" placeholder="请输入" />
        </view>
        <text class="mobilecheckcode">获取验证码</text>
      </view>
    </view>
    <view class="submitbtn">提交</view>
  </view>
</template>
<script>
import { getGraphicVerificationCodeCommonApi } from '@/utils/service'

export default {
  data() {
    return {
      codeImage: undefined,
      captchaCodeId: undefined
    }
  },
  mounted() {
    this.changeCodeImage()
  },
  methods: {
    // 点击更换图片验证码图片
    async changeCodeImage() {
      const imagesInfo = await getGraphicVerificationCodeCommonApi({ type: 9 })
      const { status, result, message } = imagesInfo
      console.log('result', imagesInfo)
      console.log('status', status)
      console.log('result', result)
      if (status) {
        this.codeImage = result.image
        console.log('result.image', result.image)
        this.captchaCodeId = result.id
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
