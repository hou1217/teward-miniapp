<template>
  <view class="page">
    <view class="content">
      <view class="intro">
        <view
          >在您注册/登录成为中通快递用户的过程中，您需要通过点击同意的形式在线签署<text
            class="link"
            @tap="goRegisterProtocol"
            >《中通会员注册服务协议》</text
          >、<text class="link" @tap="goPrivacyProtocol">《中通快递隐私政策》</text
          ><text class="bold"
            >，请您务必仔细阅读、充分理解条款内容后再点击同意（尤其是以粗体并下划线标识的条款，因为这些条款可能会明确您应履行的义务或对您的权利有所限制）。</text
          ></view
        >
        <view class="block"
          ><text class="bold"
            >请注意：如您不同意上述会员注册协议或隐私政策中的任何条款，请您停止注册/使用。如您阅读并点击同意即表示您已仔细阅读且充分理解前述全部内容，并表示您同意中通快递可以依照隐私政策中的规定处理您的个人信息。</text
          ></view
        >
      </view>
      <view class="protocol-wrap">
        点击同意即表示您已阅读并同意<text class="link" @tap="goRegisterProtocol">《中通会员注册服务协议》</text>与<text
          class="link"
          @tap="goPrivacyProtocol"
          >《中通快递隐私政策》</text
        >。
      </view>
    </view>
    <view class="footer">
      <!-- <view
        btnType="black"
        btnText="撤销同意条款"
        width="360"
        height="92"
        fontsize="32"
        fontWeight="bold"
        @btnClick="handleDisagree"
      >
      </view> -->
      <view class="popup-footer-agree" @tap.stop="handleDisagree">
        <span>撤销同意条款</span>
      </view>
    </view>
    <zto-dialog
      ref="dialog"
      :isShowTitle="false"
      :content="'如撤销同意条款，将退出登录状态'"
      :maskClick="false"
      :manualClose="true"
      :btnList="btnList"
      :zIndex="10000"
      @cancel="handleClose"
      @confirm="handleCancelConfirm"
    ></zto-dialog>
  </view>
</template>

<script>
import { cancelUserBind } from '@/utils/service'
import { event } from '@/utils/util'
import { ENV_CONFIG } from '@/config/system'

const app = getApp()

export default {
  data() {
    return {
      btnList: [
        {
          event: 'cancel',
          text: '取消'
        },
        {
          event: 'confirm',
          text: '确认撤销'
        }
      ]
    }
  },
  methods: {
    // ...mapActions(['LOGOUT']),
    handleDisagree() {
      this.$refs.dialog.open()
    },
    handleClose() {
      this.$refs.dialog.close()
    },
    handleCancelConfirm() {
      this.$refs.dialog.close()
      this.cancelUserBindHandle()
    },
    /**
     * 退出登录
     */
    cancelUserBindHandle() {
      if (!app.globalData.store.getters.mobile) {
        uni.showToast({
          title: '您还没有登录',
          icon: 'none',
          mask: true
        })
        return
      }

      cancelUserBind({}).then(res => {
        if (res.status) {
          uni.showToast({
            title: '退出成功',
            icon: 'none',
            mask: true
          })
          app.globalData.store.dispatch('clearState')
          const history = uni.getStorageSync('historyList')
          const region = uni.getStorageSync('region')
          uni.clearStorageSync()
          uni.setStorageSync('historyList', history)
          uni.setStorageSync('region', region)
          console.log(uni.getStorageSync('historyList'))
          event.trigger('RESETFILTER')
          // app.globalData.store.dispatch('setState', { ...app.globalData.store.getters, mobile: '' });
          setTimeout(() => {
            uni.switchTab({
              url: '/pages/index/index'
            })
          }, 500)
          this.setData({
            needLogin: true,
            tipsShow: false,
            hasMobile: false
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    goRegisterProtocol() {
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/user-protocol.html`)}`
      })
    },
    goPrivacyProtocol() {
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/privacy-policy.html`)}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  box-sizing: border-box;
  background: #fff;
  padding: 32rpx 32rpx calc(124rpx + env(safe-area-inset-bottom));
}

.content {
  text-align: justify;
}

.intro {
  font-size: 28rpx;
  font-weight: normal;
  line-height: 42rpx;
  color: #1f2835;

  .block {
    margin-top: 40rpx;
  }

  .link {
    color: #006aff;
  }

  .bold {
    color: #1f2835;
    font-weight: bold;
  }

  .underline {
    text-decoration: underline;
  }
}

.protocol-wrap {
  padding: 80rpx 0 0;
  font-size: 28rpx;
  font-weight: normal;
  line-height: 42rpx;
  color: #1f2835;

  .link {
    color: #006aff;
  }
}

.footer {
  position: fixed;
  width: 100%;
  box-sizing: border-box;
  bottom: 0;
  left: 0;
  border-top: 1rpx solid #eaeef1;
  padding: 16rpx 32rpx calc(16rpx + env(safe-area-inset-bottom));
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  .popup-footer-agree {
    width: 360rpx;
    height: 92rpx;
    font-size: 32rpx;
    font-weight: bold;
    border: 1px solid #ededed;
    background: #fff;
    color: #1f2835;
    border-radius: 46rpx;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
