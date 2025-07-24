<template>
  <view class="con">
    <view class="container">
      <view class="authIcoBox">
        <image src="https://fscdn.zto.com/fs8/M01/0F/F5/CgRRcWOW8jCANmBhAABiyrrVmJE255.png" class="authIcoImg"> </image>
        <view>欢迎使用</view>
        <view>中通快递管家</view>
      </view>
      <!-- #ifdef MP-WEIXIN -->
      <button v-if="agree" class="authWxLogin" open-type="getPhoneNumber" @getphonenumber="getWxPhoneNumber">
        <!-- <image src="/static/images/wxIco.png" class="wxIco"></image> -->
        <view>手机号快捷登录</view>
      </button>
      <button v-else class="authWxLogin" @tap="checkAgree">
        <!-- <image src="/static/images/wxIco.png" class="wxIco"></image> -->
        <view>手机号快捷登录</view>
      </button>
      <!-- #endif -->
      <!-- #ifdef MP-WEIXIN -->
      <view class="phoneLogin" @tap="bindPhonePage">手机号登录</view>
      <!-- #endif -->
      <!-- #ifdef MP-ALIPAY -->
      <button v-if="agree" class="authWxLogin alipay" open-type="getPhoneNumber" @getphonenumber="getAlipayPhoneNumber">
        <image src="https://fscdn.zto.com/fs21/M02/F0/01/CgRRhWO2cBuAMsBbAAAD_DEo-A8631.png" class="wxIco"></image>
        <view>支付宝账户快速登录</view>
      </button>
      <button v-else class="authWxLogin alipay" @tap="checkAgree">
        <image src="https://fscdn.zto.com/fs21/M02/F0/01/CgRRhWO2cBuAMsBbAAAD_DEo-A8631.png" class="wxIco"></image>
        <view>支付宝账户快速登录</view>
      </button>
      <!-- #endif -->
    </view>

    <view class="bottomPrompt" @tap.stop.prevent="onAgree">
      <view v-if="!agree" class="circle"></view>
      <icon v-if="agree" type="success" size="15" color="#0659EE" />
      <text>我已经阅读并同意</text>
      <view class="blueColor"
        ><text @tap.stop.prevent="registerProtocol">《用户注册协议》</text
        ><text @tap.stop.prevent="openAgreement">、《隐私政策协议》</text></view
      >
    </view>
    <privacy-pop></privacy-pop>
  </view>
</template>

<script>
import { login, wechatAuthBind, wxGetUserInfo } from '../../utils/service'
import { loginWithAlipay } from '@/api/buySheet/buySheet'
import { getPlatform } from '@/utils/compatible'
import { tryGoToNewBill } from '../../utils/newBill'
import { dto } from '@/utils/userDto.js'
import PrivacyPop from '@/components/privacyPop/privacyPopup'
import { ENV_CONFIG } from '@/config/system'
import { getPropertiesFromApollo } from '@/api/userInfo'

const utils = require('../../utils/util')

const app = getApp()
export default {
  components: { PrivacyPop },
  data() {
    return {
      platfrom: getPlatform(),
      agree: false,
      options: null,
      // flag: false,
      slideImg: [
        {
          img: 'https://zpa.zto.com/template/auth_banner_1.png'
        },
        {
          img: 'https://zpa.zto.com/template/auth_banner_2.png'
        },
        {
          img: 'https://zpa.zto.com/template/auth_banner_3.png'
        }
      ]
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('-------authorization-otions:', options)
    this.onLoadClone3389(options)
    this.$handleUserLogin(false)
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    uni.reportAnalytics('visit_uv_new_source', {
      scene: app.globalData.scene
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onUnload() {
    // if (!this.flag) {
    //   wx.navigateTo({
    //     url: `/pages/authorization/authorization`
    //   })
    // }
  },
  methods: {
    /**
     * 同意用户协议
     */
    onAgree() {
      this.agree = !this.agree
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
        url: `${this.$urls.H5_VIEW}?url=${encodeURIComponent(`${ENV_CONFIG.exstendH5}/registerProtocol.html`)}`
      })
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoadClone3389(options) {
      this.options = options
    },

    /**
     * 微信授权
     */
    getUserInfo(e) {
      // wx.showLoading({
      //   title: '处理中...',
      //   mask: true
      // })
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        console.log('用户拒绝授权')
        return
      }
      this.flag = true
      uni.reLaunch({
        url: '/pages/index/index'
      }) // login().then(() => {
      //   wx.hideLoading()
      // })
    },
    checkAgree() {
      if (!this.agree) {
        uni.showToast({
          title: '请同意《用户注册协议》《隐私政策协议》',
          icon: 'none',
          mask: true
        })
      }
    },
    // 微信授权登录
    getWxPhoneNumber(e) {
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      console.log(e, 'ee')
      if (e.detail.errMsg === 'getPhoneNumber:ok') {
        wechatAuthBind({
          sessionKey: '',
          encryptedData: e.detail.encryptedData,
          iv: e.detail.iv
        })
          .then(res => {
            if (res.status) {
              utils.reportEvent('register_uv_new_source', {
                position: 'author-wechatAuthBind'
              })
              login().then(() => {
                console.log('lastPage---------23')
                wxGetUserInfo()
                uni.removeStorageSync('selectedSupplier')
                uni.hideLoading()
                uni.navigateBack({
                  delta: -1,
                  success() {
                    // 授权成功，并登录成功后，尝试跳转年度账单活动页（间隔2s）
                    setTimeout(() => {
                      tryGoToNewBill()
                    }, 2000)
                  }
                })
                const lastPage = getCurrentPages()[getCurrentPages().length - 2]
                lastPage && lastPage.$vm && lastPage.$vm.refreshOnLoad && lastPage.$vm.refreshOnLoad()
                if (this.options.mode && this.options.mode === 'handleAlertLogin') return
                if (lastPage) {
                  lastPage.onLoad(
                    this.options.from === 'scan' || this.options.from === 'ztoopen'
                      ? {
                          scene: this.options.scene
                        }
                      : { ...this.options }
                  )
                }
              })
            } else {
              uni.showToast({
                title: res.message,
                mask: true,
                icon: 'none'
              })
            }
          })
          .catch(() => {
            console.warn('获取微信手机号出错')
            uni.hideLoading()
          })
        this.getOpenPrivacyService()
      } else {
        uni.hideLoading()
        console.log('用户拒绝授权')
      }
    },

    // 支付宝手机号登录
    getAlipayPhoneNumber(e) {
      console.log(e, '支付宝手机号授权信息')
      const that = this
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      if (e.detail.errMsg === 'getPhoneNumber:ok') {
        const userDto = dto.getUserDto
        if (userDto?.alipayUserInfo?.codeKey) {
          this.loginWithAlipay(e)
        } else {
          uni.hideLoading()
          login().then(() => {
            that.loginWithAlipay(e)
          })
        }
        this.getOpenPrivacyService()
      } else {
        uni.hideLoading()
      }
    },

    async loginWithAlipay(e) {
      const userDto = dto.getUserDto
      console.log(userDto, 'code换取的信息')
      const params = {
        loginType: '31',
        aliPayLoginReq: {
          encrytedData: e.detail.encryptedData,
          sign: e.detail.sign,
          codeKey: userDto.alipayUserInfo.codeKey
        }
      }
      const res = await loginWithAlipay(params)
      console.log(res, '支付宝登录信息')
      if (res.status) {
        console.log('登录成功')
        login().then(() => {
          uni.hideLoading()
          uni.navigateBack({
            delta: 1
          })
        })
      } else {
        uni.showToast({
          title: res.message,
          mask: true,
          icon: 'none'
        })
      }
    },
    back() {
      uni.navigateBack({
        delta: -1,
        success() {
          // 授权成功，并登录成功后，尝试跳转年度账单活动页（间隔2s）
          setTimeout(() => {
            tryGoToNewBill()
          }, 2000)
        }
      })
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (lastPage) {
        lastPage.onLoad(
          this.options.from === 'scan' || this.options.from === 'ztoopen'
            ? {
                scene: this.options.scene
              }
            : { ...this.options }
        )
      }
    },

    bindPhonePage() {
      const from = this.options.from
      const scene = this.options.scene
      const action = this.options.action
      const wxRoomId = this.options.wxRoomId
      const type = this.options.type
      const wxRoomName = this.options.wxRoomName
      const billCode = this.options.billCode
      const workCode = this.options.workCode
      const shevlesCode = this.options.shevlesCode

      const groupId = this.options.groupId
      const token = this.options.token
      const selectType = this.options.selectType

      const fr = from === 'scan' || from === 'ztoopen' ? `?from=${from}` : ''
      const sc = scene ? (from ? `&scene=${scene}` : `?scene=${scene}`) : ''
      const ac = action ? `?action=${action}` : ''
      const rmId = wxRoomId ? `&wxRoomId=${wxRoomId}` : ''
      const rmNm = wxRoomName ? `&wxRoomName=${wxRoomName}` : ''
      const wc = workCode ? `&workCode=${workCode}` : ''
      const bc = billCode ? `&billCode=${billCode}` : ''
      const shc = shevlesCode ? `?shevlesCode=${shevlesCode}` : ''
      const tp = type ? `&type=${type}` : ''

      const gId = groupId ? `&groupId=${groupId}` : ''
      const tken = token ? `&token=${token}` : ''
      const stype = selectType ? `&selectType=${selectType}` : ''

      const url = `/my/bindPhone/bindPhone${fr}${sc}${ac}${shc}${rmId}${rmNm}${wc}${bc}${tp}${gId}${tken}${stype}`
      uni.navigateTo({
        url
      })
    },

    onBlurMobileDelay() {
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
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
        if (res.status && res.result) {
          uni.setStorageSync('agreeProtocolVersion', res.result)
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/* pages/authorization/authorization.wxss */
.con {
  position: relative;
  width: 100%;
  height: 100vh;
  background: #fff;
}

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.authSwiper {
  width: 100%;
  height: 900rpx;
  margin-top: 40rpx;
}

.slide-image {
  width: 100%;
  height: 100%;
}

.swiperItem {
  max-width: 660rpx;
  padding: 0 10rpx !important;
}

.auth {
  width: 360rpx;
  height: 88rpx;
  line-height: 88rpx;
  margin-top: 88rpx;
  padding: 0;
  background: #0f92f4;
  border-radius: 8rpx;
  color: #fff;
  font-size: 32rpx;
}

.auth::after {
  border: none;
}

.click:active {
  background-color: rgba(0, 0, 0, 0.1);
  opacity: 0.7;
}

.authIcoBox {
  text-align: center;
  font-size: 36rpx;
  color: #333333;
  padding-top: 180rpx;
  line-height: 60rpx;
}

.authIcoImg {
  width: 160rpx;
  height: 192rpx;
  margin-bottom: 10rpx;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  font-weight: 500;
  background: #28c445;
  border-radius: 41rpx;
  color: #fff;
  margin-top: 80rpx;
  &.alipay {
    background: #1577ff;
  }
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.phoneLogin {
  font-size: 32rpx;
  text-align: center;
  color: #0659ee;
  margin-top: 50rpx;
}

.bottomPrompt {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  bottom: 85rpx;
  width: 100%;
  font-size: 26rpx;
  text {
    margin-left: 10rpx;
  }
}

.blueColor {
  color: #0659ee;
}
.circle {
  width: 24rpx;
  height: 24rpx;
  box-sizing: border-box;
  border-radius: 50%;
  border: 2rpx solid #999;
}
</style>
