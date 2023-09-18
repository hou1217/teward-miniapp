<template>
  <uni-popup ref="popup" class="privacy-pop" type="bottom" :animation="false">
    <view class="half-screen-dialog">
      <view class="half-screen-dialog__hd">
        <text class="half-screen-dialog__title">中通快递管家隐私政策概要</text>
      </view>
      <view class="half-screen-dialog__bd">
        <view class="half-screen-dialog__tips"
          >亲爱的用户，感谢您一直以来的支持！为了更好地保护您的权益，同时遵守相关监管要求，请认真阅读
          <text class="agreement-text" @tap="openPrivacyContract"> {{ privacyContractName }}</text
          >，特向您说明如下：
        </view>
        <view class="half-screen-dialog__tips"
          >1.为向您提供基本的快递服务，我们会遵循正当、合法、必要的原则收集和使用必要的信息。</view
        >
        <view class="half-screen-dialog__tips"
          >2.基于您的授权我们可能会收集和使用您的相关信息，您有权拒绝或取消授权。</view
        >
        <view class="half-screen-dialog__tips"
          >3.未经您的授权同意，我们不会将您的信息共享给第三方或用于您未授权的其他用途。</view
        >
        <view class="half-screen-dialog__tips">4.您可以对上述信息进行访问、更正、删除、以及注销账户。</view>
      </view>
      <view class="half-screen-dialog__ft">
        <view class="half-screen-dialog__btn-area">
          <button id="disagree-btn" class="cancel-btn" @tap="handleDisagree">不同意</button>
          <button
            id="agree-btn"
            type="primary"
            open-type="agreePrivacyAuthorization"
            class="agree-btn"
            @agreeprivacyauthorization="handleAgree"
          >
            同意并继续
          </button>
        </view>
      </view>
    </view>
  </uni-popup>
</template>

<script>
let privacyHandler
const privacyResolves = new Set()
const closeOtherPagePopUpHooks = new Set()
if (wx.onNeedPrivacyAuthorization) {
  console.log('onNeedPrivacyAuthorization')
  wx.onNeedPrivacyAuthorization(resolve => {
    console.log('onNeedPrivacyAuthorization', resolve)
    if (typeof privacyHandler === 'function') {
      privacyHandler(resolve)
    }
  })
}
const closeOtherPagePopUp = closePopUp => {
  console.log('closeOtherPagePopUpHooks', closePopUp)
  closeOtherPagePopUpHooks.forEach(hook => {
    if (closePopUp !== hook) {
      hook()
    }
  })
}
export default {
  data() {
    return {
      privacyContractName: ''
    }
  },
  mounted() {
    // 处理小程序 attached 生命周期
    if (wx.getPrivacySetting) {
      wx.getPrivacySetting({
        success: res => {
          console.log(res) // 返回结果为: res = { needAuthorization: true/false, privacyContractName: '《xxx隐私保护指引》' }
          if (res.needAuthorization) {
            // 需要弹出隐私协议
            this.privacyContractName = res.privacyContractName
            this.popUp()
          } else {
            // 用户已经同意过隐私协议，所以不需要再弹出隐私协议，也能调用隐私接口
          }
        },
        fail: () => {},
        complete: () => {}
      })
      this.attached()
    }
  },
  destroyed() {
    closeOtherPagePopUpHooks.delete(this.closePopUp)
  },
  created() {},
  methods: {
    attached() {
      const closePopUp = () => {
        this.disPopUp()
      }
      privacyHandler = resolve => {
        privacyResolves.add(resolve)
        this.popUp()
        // 额外逻辑：当前页面的隐私弹窗弹起的时候，关掉其他页面的隐私弹窗
        // closeOtherPagePopUp(closePopUp)
      }
      this.closePopUp = closePopUp
      closeOtherPagePopUpHooks.add(this.closePopUp)
    },

    handleAgree(e) {
      this.disPopUp()
      // 这里演示了同时调用多个wx隐私接口时要如何处理：让隐私弹窗保持单例，点击一次同意按钮即可让所有pending中的wx隐私接口继续执行 （看page/index/index中的 wx.getClipboardData 和 wx.startCompass）
      privacyResolves.forEach(resolve => {
        resolve({
          event: 'agree',
          buttonId: 'agree-btn'
        })
      })
      privacyResolves.clear()
    },

    handleDisagree(e) {
      this.disPopUp()
      privacyResolves.forEach(resolve => {
        resolve({
          event: 'disagree'
        })
      })
      privacyResolves.clear()
    },

    popUp() {
      console.log('popUp', this.$refs.popup)
      this.$refs.popup.open()
    },

    disPopUp() {
      console.log('disPopUp')
      this.$refs.popup.close()
    },

    openPrivacyContract() {
      wx.openPrivacyContract({
        success: res => {
          console.log('openPrivacyContract success')
        },
        fail: res => {
          console.error('openPrivacyContract fail', res)
        }
      })
    }
  }
}
</script>
<style scoped lang="scss">
.half-screen-dialog {
  background-color: #ffffff;
  border-radius: 24rpx 24rpx 0 0;
}
.half-screen-dialog {
  padding: 0;
}
.agreement-text {
  color: #006aff;
}
.half-screen-dialog .half-screen-dialog__hd {
  padding: 26rpx 0;
  text-align: center;
  border-bottom: 1rpx solid #e4e7ed;
  font-size: 32rpx;
  font-weight: 600;
  color: #1f2835;
}
.half-screen-dialog .half-screen-dialog__bd {
  padding: 28rpx 32rpx 0 32rpx;
  .half-screen-dialog__tips {
    font-size: 28rpx;
    font-weight: normal;
    color: #1f2835;
    padding-bottom: 28rpx;
  }
}
.half-screen-dialog .half-screen-dialog__ft {
  padding: 20rpx 32rpx 45rpx 32rpx;
  border-top: 1rpx solid #e4e7ed;
  .half-screen-dialog__btn-area {
    display: flex;
    align-items: center;
    .cancel-btn {
      width: 320rpx;
      border: 1rpx solid #e0e1e3;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-weight: normal;
      &::after {
        border: none;
      }
    }
    .agree-btn {
      width: 320rpx;
      border-radius: 44rpx;
      font-size: 32rpx;
      font-weight: normal;
    }
  }
}
</style>
