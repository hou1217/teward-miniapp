<template>
  <block>
    <button class="cell" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">
      <text class="left fc-333 fs-30">使用微信绑定手机号</text>
      <view class="right fs-30 fc-blue">
        <text style="margin-right: 20rpx">去授权</text>
        <i-icon type="enter" :size="30" color="#999" />
      </view>
    </button>

    <view class="content">
      <view class="cell first-cell-change">
        <view class="content-title">当前绑定的手机号码</view>
      </view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/20ce8083e7154a7cbbe0eb6eb06fd0b7.png"
          />
          <input placeholder="请输入手机号" placeholder-class="fc-999 fs-30" :value="userMobile" :disabled="true" />
        </view>
      </view>

      <view class="x-line"></view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0008ce6b75ab45fda2fa808455e90f9c.png"
          />
          <input
            maxlength="4"
            placeholder="请输入图片验证码"
            placeholder-class="fc-999 fs-30"
            :value="captchaCodeOne"
            @input="onCaptchaCodeInputOne"
          />
        </view>
        <image :src="codeImageOne" class="codeImage" @tap="changeCodeImageOne"></image>
      </view>

      <view class="x-line"></view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0008ce6b75ab45fda2fa808455e90f9c.png"
          />
          <input
            type="number"
            maxlength="6"
            placeholder="请输入验证码"
            placeholder-class="fc-999 fs-30"
            :value="captchaOne"
            @input="onInputCaptchaOne"
          />
        </view>
        <view v-if="canGetCaptchaOne" class="btn-sm fs-28 fc-blue" @tap.stop.prevent="getCaptchaOne">获取验证码</view>
        <text v-else class="btn-sm fs-28 fc-blue">{{ clockOne }}s</text>
      </view>
    </view>
    <view class="content">
      <view class="cell first-cell-change">
        <view class="content-title">新手机号码</view>
      </view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/20ce8083e7154a7cbbe0eb6eb06fd0b7.png"
          />
          <input
            placeholder="请输入手机号"
            placeholder-class="fc-999 fs-30"
            :value="mobile"
            :focus="mobileFocus"
            type="number"
            @blur="onBlurMobile"
            @focus="onFocusMobile"
            @input="onInputMobile"
          />
          <i-icon
            :style="!(mobile && mobileFocus) ? 'display: none;' : 'padding: 10rpx 0 10rpx 10rpx;'"
            type="delete_fill"
            :size="40"
            color="#999"
            @tap.native.stop.prevent="onClearMobile"
          />
          <!-- <picker :value="index" :range="accountList" @change="onChangeMobile" @tap.stop.prevent="onBlurMobileDelay">
            <i-icon
              v-if="showList && accountList.length > 0"
              :style="mobile && mobileFocus ? 'display: none;' : 'padding: 10rpx 0 10rpx 10rpx;'"
              type="unfold"
              :size="40"
              color="#999"
            />
          </picker> -->
        </view>
      </view>

      <view class="x-line"></view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0008ce6b75ab45fda2fa808455e90f9c.png"
          />
          <input
            maxlength="4"
            placeholder="请输入图片验证码"
            placeholder-class="fc-999 fs-30"
            :value="captchaCode"
            @input="onCaptchaCodeInput"
          />
        </view>
        <image :src="codeImage" class="codeImage" @tap="changeCodeImage"></image>
      </view>

      <view class="x-line"></view>
      <view class="cell">
        <view class="left fc-333 fs-30">
          <image
            class="img"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/0008ce6b75ab45fda2fa808455e90f9c.png"
          />
          <input
            type="number"
            maxlength="6"
            placeholder="请输入验证码"
            placeholder-class="fc-999 fs-30"
            :value="captcha"
            @input="onInputCaptcha"
          />
        </view>
        <view v-if="canGetCaptcha" class="btn-sm fs-28 fc-blue" @tap.stop.prevent="getCaptcha">获取验证码</view>
        <text v-else class="btn-sm fs-28 fc-blue">{{ clock }}s</text>
      </view>
    </view>

    <!-- 同意协议 -->
    <view v-if="!isAuditing" class="agreement" @tap.stop.prevent="onAgree">
      <icon v-if="!agree" type="circle" size="15" />
      <icon v-if="agree" type="success" size="15" color="#0659EE" />
      <text>我已经阅读并同意</text>
      <text style="color: #006aff" @tap.stop.prevent="registerProtocol">《用户注册协议》</text
      ><text style="color: #006aff" @tap.stop.prevent="openAgreement">、《隐私政策协议》</text>
    </view>
    <!-- 同意协议 -->

    <view class="btn-big fc-white fs-32" @tap.stop.prevent="onConfirm">{{ confirmText }}</view>
    <privacy-pop></privacy-pop>
  </block>
</template>

<script>
import iIcon from '@/components/icon/index'
import { isBlank, isMobile } from '@/utils/util'
import { getCustomerUserInfo } from '@/api/userInfo'
import {
  userSendvericodeApi,
  loginUserSendVeriCodeMsgApi,
  generateGraphicVerificationCodeApi,
  getGraphicVerificationCodeCommonApi
} from '@/api/changeAccount/index'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

const app = getApp()
export default {
  components: {
    PrivacyPop,
    iIcon
  },
  /**
   * 组件的属性列表
   */
  props: {
    showList: {
      type: Boolean,
      default: false
    },
    confirmText: {
      type: String,
      default: '绑定'
    }
  },
  data() {
    return {
      mobile: '',
      captcha: '',
      captchaOne: '',
      mobileFocus: true,
      mobileFocusOne: true,
      canGetCaptcha: true,
      canGetCaptchaOne: true,
      clock: 59,
      clockOne: 59,
      accountListVisible: false,
      index: 0,
      accountList: [],
      agree: false,
      captchaCode: '',
      codeImage: '',
      captchaCodeId: '',

      captchaCodeOne: '',
      codeImageOne: '',
      captchaCodeIdOne: '',

      isAuditing: '',
      userMobile: ''
    }
  },
  watch: {
    showList: {
      handler(newVal) {
        this.setData({
          showList: newVal
        })
      },

      immediate: true
    },

    confirmText: {
      handler(newVal) {
        this.setData({
          confirmText: newVal
        })
      },

      immediate: true
    }
  },
  mounted() {
    this.userMobile = app.globalData.store.getters.mobile || ''
    this.getCustomerUserInfoQuery()
    const accountList = uni.getStorageSync('accountList')

    if (accountList) {
      this.setData({
        accountList
      })
    }
    this.changeCodeImageOne()
  },
  /**
   * 组件的方法列表
   */
  methods: {
    getCustomerUserInfoQuery() {
      getCustomerUserInfo()
        .then(res => {
          if (res.status && res.result && res.result.mobile) {
            this.userMobile = res.result.mobile
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('查询用户基础资料失败', err)
        })
    },
    getUser() {
      setTimeout(() => {
        this.setData({
          mobileFocus: false
        })
      }, 500)
      uni.getUserProfile({
        desc: '获取用户昵称和头像', // 声明获取用户个人信息后的用途，后续会展示在弹窗中，请谨慎填写
        success: res => {
          console.log(res)
          uni.setStorageSync('shareUserInfo', res.userInfo)
        },
        fail: res => {
          uni.setStorageSync('shareUserInfo', null)
          console.log(res)
        }
      })
    },
    getPhoneNumber(e) {
      this.$emit('getphonenumber', {
        detail: e.detail
      })
    },

    onBlurMobileDelay() {
      setTimeout(() => {
        this.setData({
          mobileFocus: false
        })
      }, 500)
    },

    onFocusMobile() {
      this.setData({
        mobileFocus: true
      })
    },

    // 点击更换图片验证码图片
    changeCodeImage() {
      generateGraphicVerificationCodeApi({}).then(res => {
        if (res.status) {
          this.setData({
            codeImage: res.result.image,
            captchaCodeId: res.result.id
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
    // 点击更换图片验证码图片
    changeCodeImageOne() {
      getGraphicVerificationCodeCommonApi({ type: 4 }).then(res => {
        if (res.status) {
          this.setData({
            codeImageOne: res.result.image,
            captchaCodeIdOne: res.result.picId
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

    /**
     * 监听图片验证码的输入
     */
    onCaptchaCodeInputOne(e) {
      this.setData({
        captchaCodeOne: e.detail.value
      })
    },
    onCaptchaCodeInput(e) {
      this.setData({
        captchaCode: e.detail.value
      })
    },

    onBlurMobile() {
      this.setData({
        mobileFocus: false
      })
    },

    onInputMobile(e) {
      var tmp = e.detail.value.replace(/\D/g, '')
      this.setData({
        mobile: tmp
      })
    },

    onClearMobile() {
      this.setData({
        mobileFocus: true,
        mobile: ''
      })
    },
    onInputCaptchaOne(e) {
      this.setData({
        captchaOne: e.detail.value
      })
    },
    onInputCaptcha(e) {
      this.setData({
        captcha: e.detail.value
      })
    },

    onChangeMobile(e) {
      this.setData({
        mobile: this.accountList[e.detail.value],
        index: e.detail.value
      })
    },

    /**
     * 获取验证码
     */
    async getCaptchaOne() {
      // const mobile = this.userMobile
      const captchaCode = this.captchaCodeOne
      const captchaCodeId = this.captchaCodeIdOne
      // if (isBlank(mobile)) {
      //   uni.showToast({
      //     title: '请输入手机号',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }

      // if (!isMobile(mobile)) {
      //   uni.showToast({
      //     title: '手机号格式有误',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }

      if (!this.captchaCodeOne) {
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
      const res = await loginUserSendVeriCodeMsgApi({
        // mobile,
        picCode: captchaCode,
        picId: captchaCodeId
      })
      uni.hideLoading()
      if (res.status) {
        let time = 59
        this.setData({
          canGetCaptchaOne: false,
          clockOne: time,
          captchaOne: ''
        })
        uni.hideLoading()
        this.changeCodeImage()
        var interval = setInterval(() => {
          this.setData({
            clockOne: --time
          })

          if (this.clockOne === 0) {
            clearInterval(interval)
            this.setData({
              canGetCaptchaOne: true
            })
          }
        }, 1000)
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        // this.changeCodeImageOne()
      }
    },

    /**
     * 获取验证码
     */
    async getCaptcha() {
      const mobile = this.mobile
      const captchaCode = this.captchaCode
      const captchaCodeId = this.captchaCodeId
      // if (isBlank(mobile)) {
      //   uni.showToast({
      //     title: '请输入手机号',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }

      // if (!isMobile(mobile)) {
      //   uni.showToast({
      //     title: '手机号格式有误',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }

      // if (!this.captchaCodeOne) {
      //   uni.showToast({
      //     title: '请输入原绑定手机图片验证码',
      //     icon: 'none',
      //     mask: true
      //   })
      //   return
      // }
      if (!this.captchaCode) {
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
      const res = await userSendvericodeApi({
        mobile,
        verificationCode: captchaCode,
        verificationId: captchaCodeId
      })

      if (res.status) {
        let time = 59
        this.setData({
          canGetCaptcha: false,
          clock: time,
          captcha: ''
        })
        uni.hideLoading()
        var interval = setInterval(() => {
          this.setData({
            clock: --time
          })

          if (this.clock === 0) {
            clearInterval(interval)
            this.setData({
              canGetCaptcha: true
            })
          }
        }, 1000)
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        this.changeCodeImage()
      }
    },

    /**
     * 同意用户协议
     */
    onAgree() {
      this.setData({
        agree: !this.agree
      })
    },

    /**
     * 打开协议
     */
    openAgreement() {
      uni.navigateTo({
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/privacy-policy.html`)}`
      })
    },
    registerProtocol() {
      uni.navigateTo({
        url: '/pages/index/page/h5view/h5view?url=https://yundadan-im-extend.zto.com/registerProtocol.html'
      })
    },
    onConfirm() {
      const mobile = this.mobile
      const captcha = this.captcha
      const captchaOne = this.captchaOne
      const captchaCode = this.captchaCode
      const captchaCodeOne = this.captchaCodeOne

      if (isBlank(mobile)) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!isMobile(mobile)) {
        uni.showToast({
          title: '手机号格式有误',
          icon: 'none',
          mask: true
        })
        return
      }
      if (isBlank(captchaCodeOne)) {
        uni.showToast({
          title: '请输入原手机图形验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      if (isBlank(captchaCode)) {
        uni.showToast({
          title: '请输入新手机图形验证码',
          icon: 'none',
          mask: true
        })
        return
      }

      if (isBlank(captchaOne)) {
        uni.showToast({
          title: '请输入原手机验证码',
          icon: 'none',
          mask: true
        })
        return
      }
      if (isBlank(captcha)) {
        uni.showToast({
          title: '请输入新手机验证码',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!this.agree) {
        uni.showToast({
          title: '请同意《用户注册协议》《隐私政策协议》',
          icon: 'none',
          mask: true
        })
        return
      }

      this.$emit('confirm', {
        detail: {
          newMobile: mobile,
          preSmsCode: captchaOne,
          newSmsCode: captcha
        }
      })
    }
  }
}
</script>
<style>
.first-cell-change {
  height: 75rpx !important;
}
.first-cell-change .content-title {
  height: 75rpx;
  line-height: 75rpx;
  color: #1f2835;
  font-size: 28rpx;
  font-weight: bold;
  margin-top: 20rpx;
  margin-bottom: 20rpx;
}
.flex {
  display: flex;
}

.cell {
  height: 94rpx;
  background: #fff;
  padding: 0 30rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cell::after {
  border: none;
}

.cell .codeImage {
  width: 180rpx;
  height: 60rpx;
  margin: 0;
}

.left {
  display: flex;
  align-items: center;
  flex: 1;
}

.left input {
  flex: 1;
}

.right {
  display: flex;
  align-items: center;
  font-size: 30rpx;
}

.content {
  width: 670rpx;
  background-color: #fff;
  margin: 0 auto;
  margin-top: 20rpx;
  border-radius: 12rpx;
  overflow: hidden;
}

.img {
  width: 36rpx;
  height: 36rpx;
  margin-right: 30rpx;
}

.fc-999 {
  color: #999;
}

.fc-333 {
  color: #333;
}

.fc-blue {
  color: #0659ee;
}

.fc-white {
  color: #fff;
}

.fs-28 {
  font-size: 28rpx;
}

.fs-30 {
  font-size: 30rpx;
}

.fs-32 {
  font-size: 32rpx;
}

.x-line {
  width: 670rpx;
  height: 1px;
  margin: 0 auto;
  background: #d9d9d9;
}

.btn-sm {
  width: 180rpx;
  height: 60rpx;
  line-height: 60rpx;
  text-align: center;
  border: 2rpx solid #0659ee;
  border-radius: 10rpx;
}

.btn-sm:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.btn-big {
  width: 690rpx;
  height: 88rpx;
  line-height: 88rpx;
  text-align: center;
  margin: 0 auto;
  background: #0659ee;
  border-radius: 8rpx;
}

.btn-big:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.agreement {
  margin: 0 0 40rpx 30rpx;
  padding: 20rpx 0;
  display: flex;
  align-items: center;
}

.agreement text {
  font-size: 24rpx;
  color: #999;
  margin-left: 12rpx;
}
</style>
