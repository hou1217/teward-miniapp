<template>
  <view class="container">
    <view class="change-popup-content">
      <view class="change-popup-tips">请输入您预留合作网点的联系方式，验证通过后即可绑定面单</view>
      <view class="change-form">
        <view class="content">
          <view class="info">
            <text class="lable">手机号</text>
            <view class="info-right">
              <input
                v-model="changeMobileForm.mobile"
                class="input"
                placeholder="请输入新的手机号"
                maxlength="11"
                placeholder-class="placeholder32"
              />
            </view>
          </view>
          <view class="info">
            <text class="lable">图形验证码</text>
            <view class="info-right">
              <input
                v-model="changeMobileForm.verImage"
                class="input"
                placeholder="请输入"
                placeholder-class="placeholder32"
              />
            </view>
            <view class="ver-pic">
              <image
                mode="scaleToFill"
                class="ver-pic-image"
                :src="changeMobileForm.codeImage"
                @tap="getChangeMobileVerImage"
              ></image>
            </view>
          </view>
          <view class="info">
            <text class="lable">短信验证码</text>
            <view class="info-right">
              <input
                v-model="changeMobileForm.code"
                class="input"
                placeholder="请输入"
                placeholder-class="placeholder32"
              />
            </view>
            <view v-if="time2 === 60" class="ver-message" @tap="getChangeMobileCode">
              获取验证码
            </view>
            <view v-else class="ver-has-message"> {{ time2 }}s </view>
          </view>
        </view>
        <!-- <view class="change-form-col">
						<input class="change-form-input" maxlength="11" placeholder="请输入新的手机号"
							v-model="changeMobileForm.mobile" placeholder-class="placeholder32" />
					</view>
					<view class="change-form-col">
						<input class="change-form-input" placeholder="请输入图形验证码"
								v-model="changeMobileForm.verImage" placeholder-class="placeholder32" />
						<image mode="scaleToFill" @tap="getChangeMobileVerImage" class="change-form-input-image" :src="changeMobileForm.codeImage"></image>
					</view>
					<view class="change-form-col">
						<input class="change-form-input" placeholder="请输入验证码"
								v-model="changeMobileForm.code" placeholder-class="placeholder32" />
						<text class="change-form-get-code" v-if="time2 === 60" @tap="getChangeMobileCode">获取验证码</text>
						<text class="change-form-get-code hasSend" v-else>{{time2}}s</text>
					</view> -->
      </view>
      <view class="change-bottom">
        <button
          class="sure-change-btn"
          :disabled="!changeMobileForm.mobile || !changeMobileForm.verImage || !changeMobileForm.code"
          type="primary"
          @tap="sureChangeMobile"
        >
          确定
        </button>
      </view>
    </view>
  </view>
</template>

<script>
import {
  getSmsCodeCommonApi
} from '@/api/buySheet/buySheet'
import {
  getGraphicVerificationCodeCommonApi
} from '@/api/prepayment/prepayment'
import { changePhoneBindingElectronicApi } from '@/api/sheetListManage/index'
import { isBlank, isMobile } from '@/utils/util.js'

const app = getApp()
export default {
  data() {
    return {
      time2: 60,
      timer2: null,
      changeMobileForm: {
        mobile: '',
        verImage: '',
        code: '',
        codeImage: '',
        captchaCodeId: ''
      }
    }
  },
  onUnload() {
    console.log('changeMobile onUnload')
    this.timer2 && clearInterval(this.timer2)
  },
  /**
   * 生命周期函数--监听页面加载
   */

  onLoad(options) {
    this.getChangeMobileVerImage()
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  methods: {
    getChangeMobileVerImage() {
      getGraphicVerificationCodeCommonApi({
        type: 6
      }).then(res => {
        if (res.status) {
          this.changeMobileForm.codeImage = res.result.image
          this.changeMobileForm.picId = res.result.picId
          console.log('this.changeMobileForm', this.changeMobileForm)
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },
    async sureChangeMobile() {
      if (isBlank(this.changeMobileForm.mobile)) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!isMobile(this.changeMobileForm.mobile)) {
        uni.showToast({
          title: '手机号格式有误',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading({
        title: '查询中...',
        mask: true
      })
      const res = await changePhoneBindingElectronicApi({
        phone: this.changeMobileForm.mobile,
        code: this.changeMobileForm.code
      })
      uni.hideLoading()
      if (!res.status) {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        return
      }
      if (res.result && res.result.length > 0) {
        res.result.forEach(item => {
          this.$set(item, 'checked', true)
        })
      }
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.setData({
        mobileEfaceList2: res.result || [],
        mobileEfaceAllSelected: !!res.result,
        mobileHasSelectedList: res.result ? [...res.result] : [],
        changeMobile: this.changeMobileForm.mobile
      })
      uni.navigateBack({
        delta: 1
      })

      // this.mobileEfaceList = res.result
      // this.changeMobile = this.changeMobileForm.mobile
      // this.closeChangeMobile()
    },
    async getChangeMobileCode() {
      if (isBlank(this.changeMobileForm.mobile)) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!isMobile(this.changeMobileForm.mobile)) {
        uni.showToast({
          title: '手机号格式有误',
          icon: 'none',
          mask: true
        })
        return
      }

      if (!this.changeMobileForm.verImage) {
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
      console.log('this.changeMobileForm', this.changeMobileForm)
      const res = await getSmsCodeCommonApi({
        mobile: this.changeMobileForm.mobile,
        picCode: this.changeMobileForm.verImage,
        picId: this.changeMobileForm.picId,
        codeType: 6
      })
      uni.hideLoading()
      if (res.status) {
        this.timer2 = 59
        this.timer2 = setInterval(() => {
          if (this.time2 > 0) {
            this.time2--
          } else {
            this.time2 = 60
            clearInterval(this.timer2)
          }
        }, 1000)
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
        this.getChangeMobileVerImage()
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.change-bottom {
  padding-top: 60rpx;
  text-align: center;
  .sure-change-btn {
    border-radius: 41rpx;
    background-color: #0659ee;
    font-size: 32rpx;
    font-weight: 500;
    color: #ffffff;
    opacity: 1;
    width: 600rpx;
    &[disabled] {
      opacity: 0.5;
    }
  }
}
.change-popup-tips {
  padding: 20rpx 20rpx 0 20rpx;
  font-size: 26rpx;
  font-weight: 400;
  color: #999999;
}
.content {
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 24rpx;
  &.flex1 {
    flex: 1;
  }
}

.info {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 37rpx 30rpx;
  border-top: 1rpx solid #d9d9d9;

  .zto-left {
    display: flex;
    align-items: center;
    width: 160rpx;

    .zto-left-text {
      font-size: 28rpx;
      color: #333333;
      font-weight: 500;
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
}

.info:nth-child(1) {
  border-top: none;
}

::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}

.info-right {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: 1;
  .mobile {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }
  .change-mobile {
    display: flex;
    align-items: center;
    .change-mobile-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #999999;
    }
  }
  .right-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .companyPicker {
    width: 100%;
  }

  .picker {
    font-size: 28rpx;
    font-weight: 400;
    color: #333333;
  }

  .right-icon {
    width: 36rpx;
    height: 36rpx;
  }
}

.input {
  flex: 1;
  height: 100%;
  font-size: 28rpx;
  box-sizing: border-box;
  display: inline-block;
  vertical-align: middle;
  font-weight: 400;
}

.lable {
  font-size: 28rpx;
  font-weight: 500;
  color: #333333;
  vertical-align: middle;
  width: 160rpx;
}

.text {
  height: 60rpx;
  line-height: 60rpx;
  padding-left: 48rpx;
  font-size: 28rpx;
  color: #ff9515;
}
.ver-message {
  border-radius: 33rpx;
  font-size: 24rpx;
  font-weight: 400;
  color: #0659ee;
  padding: 12rpx 36rpx;
  border: 1rpx solid #0659ee;
}
.ver-has-message {
  border-radius: 33rpx;
  font-size: 24rpx;
  font-weight: 400;
  color: #999999;
  padding: 12rpx 36rpx;
  border: 1rpx solid #999999;
}
.ver-pic-image {
  width: 120rpx;
  height: 48rpx;
}
</style>
