<script>
import { batchAnalysisAddressEnhancedApi } from '@/api/problem/index'
import { isVirtualTelS, validateAddress } from '@/utils/util'

export default {
  name: 'inputNewAddress',
  data() {
    return {
      textareaValue: '',
      receiverAddress: '',
      address: {
        receiveCity: '',
        receiveCityId: '',
        receiveDistrict: '',
        receiveDistrictId: '',
        receiveProv: '',
        receiveProvId: '',
        receiverAddress: '',
        receiverMobile: '',
        receiverName: ''
      }
    }
  },
  onLoad(options) {
    console.log('options====', options)
    if (options.address) {
      this.address = JSON.parse(options.address)
      this.receiverAddress = `${this.address.receiveProv}${this.address.receiveCity}${this.address.receiveDistrict ||
        ''}`
      console.log('this.address====', this.address)
    }
  },
  methods: {
    submit() {
      if (
        !this.address.receiveCityId ||
        !this.address.receiveProvId ||
        !this.address.receiverAddress ||
        !this.address.receiverMobile ||
        !this.address.receiverName
      )
        return
      const address = this.address.receiverAddress
      let msg = ''

      if (!address) {
        msg = '请填写详细地址'
      } else if (!address || !address.match(/[\u2E80-\uFE4F]/g) || address.match(/[\u2E80-\uFE4F]/g).length < 4) {
        msg = '详细地址至少输入4个汉字'
      } else if (address && address.match(/[\u2E80-\uFE4F]/g).length > 50) {
        msg = '详细地址不能超过50位字符'
      }
      const { receiveProv, receiveCity, receiveDistrict } = this.address
      if (!receiveProv || receiveCity === '市' || !receiveCity || receiveDistrict === '区') {
        msg = '请选择省市区'
      } else {
        const validateRes = validateAddress(receiveProv, receiveCity, receiveDistrict)
        if (validateRes) {
          msg = `请选择正确的${validateRes}信息`
        }
      }
      const reg = /^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$|^(\d{11})([-*])(\d{4})$|^((\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})(-|\*)(\d{1,4})|(\d{7,8})(-|\*)(\d{1,4}))$|^(0\d{2,3})?(-?)400\d{7}$|^(0\d{2,3})?(-?)800\d{7}$/
      const phone = this.address.receiverMobile
      if (!phone) {
        msg = '请填写手机号'
      } else if (!isVirtualTelS(phone) && !reg.test(phone)) {
        msg = '手机号格式有误'
        getApp().globalData.zcatTrack('手机号格式有误', phone)
      }
      const name = this.address.receiverName
      if (!name) {
        msg = '请填写姓名'
      } else if (name && name.length > 50) {
        msg = '姓名不能超过50个字'
      }
      if (msg) {
        uni.showToast({
          title: msg,
          icon: 'none',
          mask: true
        })
        return
      }
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      lastPage.$vm.addressSelectChange(this.address)
      uni.navigateBack({
        delta: 1
      })
    },
    analysisAddress() {
      if (!this.textareaValue) return
      uni.showLoading()
      batchAnalysisAddressEnhancedApi({
        text: this.textareaValue
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          this.address = {
            receiveCity: res.result[0].city,
            receiveCityId: res.result[0].cityId,
            receiveDistrict: res.result[0].district,
            receiveDistrictId: res.result[0].districtId,
            receiveProv: res.result[0].province,
            receiveProvId: res.result[0].provinceId,
            receiverAddress: res.result[0].address,
            receiverMobile: res.result[0].phone,
            receiverName: res.result[0].name
          }
          this.receiverAddress = `${res.result[0].province}${res.result[0].city}${res.result[0].district}`
          console.log('this.address========', this.address)
          console.log('this.receiverAddress=========', this.receiverAddress)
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
     * 选择省市区
     */
    getRegionData() {
      this.$refs.choiceAddress.open()
      // this.$refs.regionRef.showRegion()
    },
    selectAddress(e) {
      console.log(e)
      this.address.receiveCityId = e.code[1]
      this.address.receiveDistrictId = e.code[2] || ''
      this.address.receiveProvId = e.code[0]
      this.address.receiveProv = e.text[0]
      this.address.receiveCity = e.text[1]
      this.address.receiveDistrict = e.text[2] || ''
      this.receiverAddress = `${e.text[0]}${e.text[1]}${e.text[2] || ''}`
      console.log(this.address)
    }
  }
}
</script>

<template>
  <view class="input-new-address-wrap">
    <view class="content">
      <view class="input-address">
        <textarea
          v-model="textareaValue"
          class="textarea"
          placeholder="请粘贴或输入文本，点击“识别”自动识别姓名、电话和地址"
          placeholder-style="color: #8b93a4;font-size:28rpx;"
        ></textarea>
        <view class="analysis-area"
          ><view class="analysis-btn" :class="textareaValue ? '' : 'disabled'" @tap="analysisAddress">识别</view></view
        >
      </view>
      <view class="input-info-wrap">
        <view class="input-info-col">
          <view class="input-info-col-left">
            <view class="left-text">姓名</view>
          </view>
          <view class="input-info-col-right">
            <input
              v-model="address.receiverName"
              placeholder-style="color: #8b93a4"
              class="right-input"
              placeholder="请输入姓名"
            />
          </view>
        </view>
        <view class="input-info-col">
          <view class="input-info-col-left">
            <view class="left-text">手机号</view>
          </view>
          <view class="input-info-col-right">
            <input
              v-model="address.receiverMobile"
              placeholder-style="color: #8b93a4"
              class="right-input"
              placeholder="请输入手机号"
            />
          </view>
        </view>
        <view class="input-info-col" @tap="getRegionData">
          <view class="input-info-col-left">
            <view class="left-text">省市区</view>
          </view>
          <view class="input-info-col-right">
            <view class="receiver-address" :class="receiverAddress ? '' : 'placeholder'">{{
              receiverAddress ? receiverAddress : '请选择省市区'
            }}</view>
            <image class="right-image" src="https://fscdn.zto.com/fs41/M05/45/18/CgRReWZpBpmAByNyAAABQ4NgRAw900.png" />
          </view>
        </view>
        <view class="input-info-col border-none">
          <view class="input-info-col-left">
            <view class="left-text">详细地址</view>
          </view>
          <view class="input-info-col-right">
            <input
              v-model="address.receiverAddress"
              placeholder-style="color: #8b93a4"
              class="right-input"
              placeholder="请输入详细地址"
            />
          </view>
        </view>
      </view>
    </view>

    <view class="bottom">
      <view class="bottom-btn">
        <view
          class="reply-btn"
          :class="
            !address.receiverName ||
            !address.receiverMobile ||
            !address.receiverAddress ||
            !address.receiveProvId ||
            !address.receiveCityId
              ? 'disabled'
              : ''
          "
          @tap="submit"
          >提交</view
        >
      </view>
    </view>
    <zto-choice-address ref="choiceAddress" @selectAddress="selectAddress"></zto-choice-address>
  </view>
</template>

<style scoped lang="scss">
.border-none {
  border: none !important;
}
.input-new-address-wrap {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  background-color: #f3f3f3;
  .content {
    flex: 1;
  }
  .bottom {
    width: 100%;
    background-color: #ffffff;
    padding-bottom: env(safe-area-inset-bottom);
    .bottom-btn {
      padding: 20rpx 75rpx;
      .reply-btn {
        border-radius: 44rpx;
        background: #006aff;
        font-size: 32rpx;
        font-weight: 500;
        color: #ffffff;
        text-align: center;
        padding: 22rpx;
        &.disabled {
          opacity: 0.5;
        }
      }
    }
  }
  .input-info-wrap {
    margin: 0 20rpx;
    border-radius: 24rpx;
    background-color: #ffffff;
    .input-info-col {
      padding: 38rpx 28rpx;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #e6e6e6;
      .input-info-col-left {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        width: 204rpx;
        .left-text {
          font-size: 28rpx;
          color: #232b3a;
        }
      }
      .input-info-col-right {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex: 1;
        .right-input {
          width: 100%;
          text-align: left;
          font-size: 28rpx;
          color: #232b3a;
        }
        .receiver-address {
          font-size: 28rpx;
          color: #232b3a;
          &.placeholder {
            color: #8b93a4;
          }
        }
        .right-image {
          width: 36rpx;
          height: 36rpx;
        }
      }
    }
  }
  .input-address {
    margin: 20rpx;
    border-radius: 24rpx;
    background-color: #ffffff;
    .textarea {
      padding: 28rpx;
      width: 654rpx;
      height: 100rpx;
    }
    .analysis-area {
      padding: 20rpx 28rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .analysis-btn {
        padding: 11rpx 50rpx;
        background-color: #006aff;
        border-radius: 44rpx;
        font-size: 26rpx;
        color: #ffffff;
        &.disabled {
          opacity: 0.5;
        }
      }
    }
  }
}
</style>
