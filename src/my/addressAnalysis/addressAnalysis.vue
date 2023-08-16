<template>
  <view class="container">
    <analysis-tips ref="analysisTips" @tipsUp="tipsUp"></analysis-tips>
    <cover-view v-if="before.length > 10" class="tip">粘贴地址超过10条，请删减后解析</cover-view>
    <view class="addr-textarea">
      <textarea
        v-if="showTxt || (!showTxt && textareaValue)"
        v-model="textareaValue"
        class="textarea"
        :focus="isFocus"
        maxlength="-1"
        :adjust-position="true"
        placeholder-class="textarea-place-holder"
        placeholder-style="color: #C2C4C8;font-size:28rpx;"
        @input="onInput"
        @blur="onBlur"
      ></textarea>
      <view v-else class="textarea textarea-txt" @tap.stop="onFocusTap">
        <view class="placehold-text1">请贴贴/输入地址信息，多个地址用“；”隔开</view>
        <view class="placehold-text2"
          >如：张三 18589809876 上海市青浦区华南路126号3楼201；张三 18589809876 上海市青浦区华南路126号3楼201；</view
        >
      </view>
    </view>

    <view class="space-empty"></view>
    <submit-analysis-btn
      ref="submitAnalysisBtns"
      :isSave="isSave"
      :before="before"
      :textareaValue="textareaValue"
      @onSave="onSave"
      @onEmpty="onEmpty"
      @intellAnalysis="intellAnalysis"
    ></submit-analysis-btn>
    <view :style="'height: ' + keyboardHeight + 'px;'"></view>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="PrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <analysisTipsUp ref="analysisTipsUp" :btnList="btnList"></analysisTipsUp>
  </view>
</template>

<script>
import vanPopup from '@/components/popup/index'
import submitAnalysisBtn from '../components/submitAnalysisBtn/index.vue'
import analysisTips from '../components/analysisTips/analysisTips'
import analysisTipsUp from '../components/analysisTipsUp/analysisTipsUp'

import { parseAddress, wxGetUserInfo, miniappLogin, login, wxLogin } from '@/utils/service'
import { isBlank, validateAddress } from '@/utils/util'

const app = getApp()
export default {
  components: {
    vanPopup,
    analysisTips,
    analysisTipsUp,
    submitAnalysisBtn
  },
  data() {
    return {
      textareaValue: '',
      showTxt: false,
      isFocus: false,
      before: [],
      after: [],
      isSave: false,
      height: '500rpx',
      keyboardHeight: 0,
      authVisible: false,
      btnList: [
        {
          name: '我知道了',
          event: 'confirm',
          active: true
        }
      ]
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    uni.getClipboardData({
      success: res => {
        console.log('-----111:', res)
        this.textareaValue = res.data
        this.showTxt = true
        this.split()
      }
    })
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    /**
     * 监听地址输入
     */
    onInput(e) {
      this.textareaValue = e.detail.value
      this.split()
    },

    /**
     * 分割输入的地址
     */
    split() {
      const reg = /[\;\；]/g
      const before = this.textareaValue.split(reg)
      for (let i = 0; i < before.length; i++) {
        if (isBlank(before[i])) {
          before.splice(i--, 1)
        }
      }
      this.before = before
    },

    /**
     * 清空智能填写内容
     */
    onEmpty() {
      this.textareaValue = ''
      this.before = []
    },

    handleUserAuth() {
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          wxLogin()
            .then(res => miniappLogin(res))
            .then(res => {
              if (!res) {
                uni.showModal({
                  title: '温馨提示',
                  content: '登录后才可进行更多操作，请登录',
                  cancelText: '暂不登录',
                  confirmText: '立即登录',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.navigateTo({
                        url: '/pages/authorization/authorization'
                      })
                    } else if (res.cancel) {
                      //
                    }
                  }
                })
                return false
              }

              return true
            })
        })
        return false
      }

      return true
    },

    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo()
      })
      this.closeAuthPopup()
    },

    /**
     * 智能解析
     */
    intellAnalysis() {
      if (!this.handleUserAuth()) {
        return
      }

      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      const param = {
        address: this.before.join(';')
      }
      parseAddress(param)
        .then(res => {
          if (res.status) {
            const array = res.result
            const after = []
            array.forEach(item => {
              const temp = {
                name: item.name,
                phone: item.phone,
                province: item.address.province,
                city: item.address.city,
                district: item.address.county,
                address: item.address.detail,
                isDefault: this.isSave
              }

              if (validateAddress(item.address.province, item.address.city, item.address.county) !== '') {
                temp.province = ''
                temp.city = ''
                temp.district = ''
              }

              after.push(temp)
            })
            this.setData({
              after
            })
            uni.hideLoading()
            if (this.before.length === 1) {
              uni.redirectTo({
                url: `/pagesPackage/newAddress/newAddress?mode=3&address=${encodeURIComponent(
                  JSON.stringify(this.after[0])
                )}&intellAddress=${encodeURIComponent(JSON.stringify(this.before[0]))}`
              })
            } else {
              uni.navigateTo({
                url: `/my/analysisCheck/analysisCheck?before=${encodeURIComponent(
                  JSON.stringify(this.before)
                )}&after=${encodeURIComponent(JSON.stringify(this.after))}`
              })
            }

            return
          }

          uni.showToast({
            title: '智能解析失败，请重试',
            icon: 'none',
            mask: true
          })
        })
        .catch(e => {
          console.warn('智能解析失败：', e)
        })
    },

    /**
     * 点击保存到地址簿
     */
    onSave() {
      this.isSave = !this.isSave
    },
    onFocusTap() {
      // console.log('----onFocusTap')
      setTimeout(() => {
        this.showTxt = true
        this.isFocus = true
      }, 300)
    },
    onFocus(e) {
      this.setData({
        keyboardHeight: e.detail.height
      })
      uni
        .createSelectorQuery()
        .select('.addr-textarea')
        .boundingClientRect()
        .exec(res => {
          this.setData({
            height: `calc(${res[0].height}px - 60rpx)`
          })
        })
    },

    onBlur() {
      // console.log('----onBlur')
      this.showTxt = false
      this.isFocus = false
      this.setData({
        keyboardHeight: 0
      })
      uni
        .createSelectorQuery()
        .select('.addr-textarea')
        .boundingClientRect()
        .exec(res => {
          this.setData({
            height: `calc(${res[0].height}px - 60rpx)`
          })
        })
    },
    tipsUp() {
      this.$refs.analysisTipsUp.open()
    },
    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style lang="scss" scoped>
@import '@/scss/themeVar.scss';
page {
  width: 100vw;
  height: 100vh;
  background: $--bg-blue;
}

.container {
  width: 100vw;
  height: 100vh;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  background: $--bg-blue;
  position: relative;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.tip {
  width: 100%;
  height: 80rpx;
  line-height: 80rpx;
  text-align: center;
  background: #ff8a00;
  opacity: 0.8;
  color: #fff;
  font-size: 30rpx;
}

.addr-textarea {
  display: flex;
  flex-direction: column;
  padding: 32rpx;
  background: #fff;
  border-radius: 40rpx 40rpx 0 0;
  position: relative;
  flex: 1;
  .placehold-text1 {
    position: absolute;
    width: 685rpx;
    height: 62rpx;
    line-height: 36rpx;
    font-size: 28rpx;
    left: 32rpx;
    top: 60rpx;
    color: $--color-text-disabled;
    z-index: 1;
  }
  .placehold-text2 {
    position: absolute;
    width: 685rpx;
    height: 600rpx;
    line-height: 36rpx;
    font-size: 28rpx;
    left: 32rpx;
    top: 124rpx;
    color: $--color-text-disabled;
    z-index: 1;
  }
}
.space-empty {
  width: 100%;
  height: 128rpx;
}

.textarea {
  font-size: 28rpx;
  color: #333;
  text-align: justify;
  line-height: 36rpx;
  width: 100%;
  flex: 1;
}
.textarea-txt {
  overflow: auto;
}

.textarea-place-holder {
  font-size: 28rpx;
  color: #ccc;
  line-height: 40rpx;
  text-align: justify;
}

.addr {
  font-size: 26rpx;
  padding: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  .default {
    display: flex;
    align-items: center;
  }

  ._default {
    color: #0659ee;
  }

  .default-text {
    margin-left: 10rpx;
    position: relative;
  }

  .default-text-prompt {
    position: absolute;
    top: -90rpx;
    background: #333333;
    width: 240rpx;
    left: -30rpx;
    padding: 10rpx 20rpx;
    border-radius: 8rpx;
    color: #fff;
  }

  .default-text-prompt .jiao {
    width: 30rpx;
    height: 30rpx;
    transform: rotate(45deg);
    background: #333333;
    position: absolute;
    bottom: -12rpx;
    border-radius: 8rpx;
    z-index: -1;
    left: 30rpx;
  }

  .opt {
    display: flex;
    align-items: center;
  }

  .addr-empty {
    font-size: 32rpx;
    color: #0659ee;
    width: 200rpx;
    height: 88rpx;
    line-height: 84rpx;
    box-sizing: border-box;
    text-align: center;
    border-radius: 44rpx;
    opacity: 1;

    box-sizing: border-box;
    border: 2rpx solid $--color-border-light;
  }

  .select_num {
    margin-right: 50rpx;
    color: #333;
  }

  .select_num_over {
    margin-right: 30rpx;
    color: #ff8a00;
  }

  .btn {
    width: 120rpx;
    height: 60rpx;
    line-height: 60rpx;
    text-align: center;
    color: #fff;
    border-radius: 10rpx;
    margin-left: 40rpx;
  }

  .intell_btn {
    background: #0659ee;
  }

  .disable {
    background: #ccc;
  }
}
</style>
