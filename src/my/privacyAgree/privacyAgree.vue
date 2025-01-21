<template>
  <view class="page">
    <view class="content">
      <view class="intro">
        <view>
          本政策适用于您所使用的中通快递集团成员方，包括中通快递股份有限公司、上海中通吉网络技术有限公司及其关联公司（统称“中通”、“中通快递”或“我们”）通过官方网站、App、小程序等提供的产品或服务。我们一直非常重视用户的隐私和个人信息保护。<text
            class="bold"
            >您在使用我们的产品或服务时，我们可能会收集和使用您的相关信息。在您使用我们的产品或服务前，请仔细阅读并确认您已经充分理解本政策所写明的内容，尤其是里面加粗的条款。当您使用我们的产品与/或服务时，或在本政策更新后继续使用的，即视为您已经阅读、理解并同意本政策及其更新的版本。如您不同意本政策的任何条款，您有权立即停止使用我们的产品或服务。</text
          >
        </view>
      </view>
      <view class="protocol-wrap">
        点击同意即表示您已阅读并同意<text class="link" @tap.stop="goPrivacyProtocol">《中通快递隐私政策》</text>。
      </view>
    </view>
    <view class="footer">
      <view v-if="isSupportExit" class="popup-footer-noagree" @tap.stop="handleUpdateCancel">
        <span>不同意</span>
      </view>
      <view class="popup-footer-agree" @tap.stop="handleUpdateConfirm">
        <span>我同意</span>
      </view>
    </view>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { ENV_CONFIG } from '@/config/system'

export default {
  data() {
    return {
      platform: getPlatform()
    }
  },
  computed: {
    isSupportExit() {
      return true
    }
  },
  methods: {
    ...mapMutations(['updatePrivacyAgreeState']),
    handleUpdateCancel() {
      console.log('----handleUpdateCancel')
      uni.exitMiniProgram({
        success() {}
      })
    },
    handleUpdateConfirm() {
      console.log('----handleUpdateConfirm')
      uni.setStorageSync('isAgreeProtocolConfirm', true)
      const PROTOCOL_VERSION = uni.getStorageSync('serverProtocolVersion')
      uni.setStorageSync('agreeProtocolVersion', PROTOCOL_VERSION)
      uni.navigateBack({
        delta: 1
      })
      uni.showTabBar()
      setTimeout(() => {
        this.updatePrivacyAgreeState({
          isAgree: true,
          timestamp: Date.now()
        })
      }, 1000)
    },
    goRegisterProtocol() {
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
  color: #00162e;

  .block {
    margin-top: 40rpx;
  }

  .bold {
    color: #00162e;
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
  color: #00162e;

  .link {
    color: #2989ff;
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
  justify-content: space-between;
  background: #fff;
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
</style>
