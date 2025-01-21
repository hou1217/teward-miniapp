<template>
  <view>
    <send-popup ref="firstConfirmPopup" title="中通快递隐私政策" :zIndex="20000" :showClose="false" :maskClick="false">
      <template slot="content">
        <view class="content">
          <view class="rich-text-wrap">
            <scroll-view class="rich-text" :scroll-y="true">
              <view
                >亲爱的用户，感谢您一直以来的支持！为了更好地保护您的权益，同时遵守相关监管要求，在使用中通快递之前<span
                  class="bold"
                  >，请您务必仔细阅读、充分理解<span class="link" @tap.stop="goRegisterProtocol"
                    >《中通快递用户注册服务协议》</span
                  >及<span class="link" @tap="goPrivacyProtocol">《中通快递隐私政策》</span
                  >的条款内容后再点击同意。</span
                ></view
              >

              <view class="bold"
                >请注意：如您不同意上述会员注册协议或隐私政策中的任何条款，请您停止注册/使用。如您阅读并点击同意即表示您已仔细阅读且充分理解前述全部内容，并表示您同意中通快递可以依照隐私政策中规定处理您的个人信息。</view
              >

              <view>中通快递隐私政策摘要：</view>
              <view>1.为向您提供基本的快递服务，我们会遵循正当、合法、必要的原则收集和使用您必要的信息。</view>
              <view>2.基于您的授权我们可能会收集和使用的相关信息，您有权拒绝或取消授权。</view>
              <view>3.未经您的授权同意，我们不会将您的信息共享给第三方或用于您未授权的其他用途。</view>
              <view>4.您可以对上述您所提供的信息进行访问、更正、删除以及注销账号。</view>
              <view
                >5.详细信息请您完整阅读<text class="link" @tap.stop="goPrivacyProtocol">《中通快递隐私政策》</text
                >。</view
              >
              <view class="popup-protocol">
                点击同意即表示您已阅读并同意<text class="link" @tap.stop="goRegisterProtocol"
                  >《中通快递用户注册服务协议》</text
                >及<text class="link" @tap.stop="goPrivacyProtocol">《中通快递隐私政策》</text>条款
              </view>
            </scroll-view>
          </view>
          <view class="popup-footer">
            <view v-if="isSupportExit" class="popup-footer-noagree" @tap.stop="handleFirstAgreeCancel">
              <span>不同意</span>
            </view>
            <view class="popup-footer-agree" @tap.stop="handleFirstAgreeConfirm">
              <span>我同意</span>
            </view>
          </view>
        </view>
      </template>
    </send-popup>
    <zto-dialog
      ref="updateConfirmDialog"
      title="隐私政策更新通知"
      content="尊敬的用户你好，中通快递隐私政策内容有更新，请查看更新后的隐私政策"
      :maskClick="false"
      :manualClose="true"
      :btnList="updateBtns"
      :zIndex="10000"
      @cancel="handleUpdateCancel"
      @confirm="handleUpdateConfirm"
    ></zto-dialog>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { ENV_CONFIG } from '@/config/system'
import { getPlatform } from '@/utils/compatible'

const tabBarPages = ['home']

export default {
  props: {
    pre: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      platform: getPlatform()
    }
  },
  computed: {
    ...mapState({
      privacyAgreeState: state => state.afterSales.privacyAgreeState
    }),
    isSupportExit() {
      return true
    },
    updateBtns() {
      if (this.isSupportExit) {
        return [
          {
            event: 'cancel',
            text: '取消并退出'
          },
          {
            event: 'confirm',
            text: '立即查看'
          }
        ]
      }
      return [
        {
          event: 'confirm',
          text: '立即查看'
        }
      ]
    }
  },
  watch: {
    privacyAgreeState: {
      handler(val) {
        if (val && val.isAgree) {
          this.$refs.updateConfirmDialog.close()
          uni.setStorageSync('isAgreeProtocolConfirm', true)
          const PROTOCOL_VERSION = uni.getStorageSync('serverProtocolVersion')
          uni.setStorageSync('agreeProtocolVersion', PROTOCOL_VERSION)
          if (tabBarPages.includes(this.pre)) {
            uni.showTabBar()
          }
        }
      }
    }
  },
  methods: {
    initData() {
      const isAgree = uni.getStorageSync('isAgreeProtocolConfirm')
      if (isAgree) {
        const oldVersion = uni.getStorageSync('agreeProtocolVersion')
        const PROTOCOL_VERSION = uni.getStorageSync('serverProtocolVersion')

        if (PROTOCOL_VERSION !== oldVersion) {
          if (tabBarPages.includes(this.pre)) {
            uni.hideTabBar()
          }
          setTimeout(() => {
            this.$refs.updateConfirmDialog && this.$refs.updateConfirmDialog.open()
          }, 600)
        }
      } else {
        if (tabBarPages.includes(this.pre)) {
          uni.hideTabBar()
        }
        setTimeout(() => {
          this.$refs.firstConfirmPopup && this.$refs.firstConfirmPopup.open()
        }, 600)
      }
    },
    handleFirstAgreeCancel() {
      console.log('---handleFirstAgreeCancel')
      this.$refs.firstConfirmPopup.close()
      if (tabBarPages.includes(this.pre)) {
        uni.showTabBar()
      }
      uni.exitMiniProgram({
        success() {}
      })
    },
    handleFirstAgreeConfirm() {
      this.$refs.firstConfirmPopup.close()
      uni.setStorageSync('isAgreeProtocolConfirm', true)
      const PROTOCOL_VERSION = uni.getStorageSync('serverProtocolVersion')
      uni.setStorageSync('agreeProtocolVersion', PROTOCOL_VERSION)
      if (tabBarPages.includes(this.pre)) {
        uni.showTabBar()
      }
    },
    handleUpdateCancel() {
      this.$refs.updateConfirmDialog.close()
      uni.exitMiniProgram({
        success() {}
      })
    },
    handleUpdateConfirm() {
      const url = this.$urls.PRIVACY_AGREE
      console.log('-------handleUpdateConfirm:', url)
      uni.navigateTo({
        url: '/pages/privacyAgree/privacyAgree',
        success(res) {
          console.log('----handleUpdateConfirm-succ:', res)
        },
        fail(err) {
          console.log('----handleUpdateConfirm-err:', err)
        }
      })
    },
    goRegisterProtocol() {
      console.log('----goRegisterProtocol')
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/registerProtocol.html`)}`
      })
    },
    goPrivacyProtocol() {
      console.log('----goPrivacyProtocol')
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/privacy-policy.html`)}`
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.content {
  position: relative;
  .popup-footer {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    .popup-footer-noagree {
      width: 256rpx;
      height: 92rpx;
      font-size: 32rpx;
      font-weight: bold;
      border: 1px solid #ededed;
      background: #fff;
      color: #00162e;
      border-radius: 46rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .popup-footer-agree {
      width: 398rpx;
      height: 92rpx;
      font-size: 32rpx;
      font-weight: bold;
      background: #006aff;
      color: #fff;
      border-radius: 46rpx;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}
.rich-text-wrap {
  padding: 10rpx 32rpx 118rpx;
  font-size: 28rpx;
  line-height: 42rpx;
  color: #00162e;
  box-sizing: border-box;
  text-align: justify;

  .rich-text {
    max-height: 1100rpx;
  }

  .bold {
    font-weight: bold;
  }

  .link {
    color: #2989ff;
  }
}

.popup-protocol {
  padding: 36rpx 0 32rpx;
  font-size: 24rpx;
  font-weight: normal;
  line-height: 37rpx;
  color: #00162e;
  box-sizing: border-box;

  .link {
    color: #2989ff;
  }
}

.popup-footer {
  padding: 16rpx 32rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
}
</style>
