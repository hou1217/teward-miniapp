<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-10-14 13:44:23
-->
<template>
  <view class="container">
    <view class="supplement">
      <view class="title">
        请补充推广员基本信息
      </view>
      <zto-name-input
        ref="ztoNameInput"
        v-model="address.name"
        class="cus-name"
        :isFocusName="isFocusName"
        :title="'推广员姓名'"
        :maxlength="20"
        :placeholdStr="'请输入推广员姓名'"
        :errName="errMsgObj.errName"
        @tapInputName="tapInputName"
        @clearName="clearName"
        @input="inputName"
        @blur="blurName"
      ></zto-name-input>
      <zto-name-input
        ref="ztoNameInput"
        v-model="address.phone"
        class="cus-tel"
        :isFocusName="isFocusTel"
        :title="'推广员手机号'"
        :maxlength="11"
        :inputType="'text'"
        :placeholdStr="'请输入手机号'"
        :errName="errMsgObj.errTel"
        @tapInputName="tapInputTel"
        @clearName="clearPhone"
        @input="inputTel"
        @blur="blurTel"
      ></zto-name-input>
    </view>

    <view class="head-info">
      <view class="head-info-icon">
        <image
          mode="scaleToFill"
          class="avatar-null"
          src="https://fscdn.zto.com/fs41/M07/64/EC/CgRReWdjrDWAGI3SAAALzLxm_0Q013.png"
        ></image>
      </view>
      <view class="list-item__right">
        <view class="list-item__right-top">
          <view class="shop-name van-ellipsis">{{ usermobile }}</view>
          <view class="refund-status">({{ username }})</view>
        </view>
        <view class="list-item__right-bottom">
          <view class="promotion">我的推广码：</view>
          <view class="promotion-code">{{ promotionCode }}</view>
          <view v-if="promotionCode" class="copy" @tap.stop="copyCode(promotionCode)">
            <image
              class="copy-info"
              src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
            ></image>
          </view>
        </view>
      </view>
    </view>
    <view
      v-for="(item, index) in list"
      :key="index"
      class="list-item-wrap van-hairline--bottom"
      @click="onItemClick(item)"
    >
      <view class="tou">
        <image
          mode="scaleToFill"
          class="avatar-null"
          src="https://fscdn.zto.com/fs41/M07/64/EC/CgRReWdjrDWAGI3SAAALzLxm_0Q013.png"
        ></image>
      </view>
      <view class="list-item__right">
        <view class="list-item__right-top">
          <view class="shop-name van-ellipsis">{{ item.mobile }}</view>
          <view class="refund-status">({{ item.shopName }})</view>
        </view>
        <view class="list-item__right-bottom">
          <view class="user-mobile">绑定的店铺数</view>
          <view class="auth-status">{{ item.shopCount }}</view>
        </view>
      </view>
    </view>
    <bottom-submit
      ref="bottomSubmit"
      class="confirmbtn"
      :submitTxt="'确认'"
      :submitDisable="false"
      :bgColor="'#fff'"
      @submit="submit"
      @concel="concel"
    ></bottom-submit>
  </view>
</template>

<script>
import bottomSubmit from './components/supplementBottomSubmit/supplementBottomSubmit'
import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import {
  copyInfo,
  debounce,
  isBlank,
  isMobileOrTelS,
  isMobileOrTel,
  isVirtualTelS,
  isMobile,
  validateAddress,
  parseAddAddress,
  changeTel,
  isHasInfo,
  showTip
} from '@/utils/util'

export default {
  components: { bottomSubmit },
  data() {
    return {
      address: {
        name: '',
        phone: ''
      },
      isFocusName: false, // 是否聚焦 姓名
      isFocusTel: false, // 是否聚焦 电话
      errMsgObj: {
        errName: '',
        errTel: ''
      },
      list: [
        {
          shopName: '发的地方地方',
          mobile: '188****4155',
          shopCount: 4
        }
      ],
      usermobile: '18838004155',
      username: '滑红波',
      promotionCode: 'XC0006'
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {},
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  onShareAppMessage() {},
  methods: {
    tapInputName() {
      setTimeout(() => {
        this.isFocusName = true
      }, 300)
    },
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 20) {
        val = val.slice(0, 20)
      }
      this.address = {
        ...this.address,
        name: val
      }
    },
    blurName() {
      const name = this.address.name
      if (name) {
        this.address = {
          ...this.address,
          name: filterSpace(filterEmoji(name))
        }
      }
      this.validateName()
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 校验表单-姓名
    validateName() {
      const { name } = this.address
      let errName
      if (!name) {
        errName = '请填写推广人姓名'
      } else if (name && name.length > 20) {
        errName = '姓名不能超过20个字'
      }
      this.errMsgObj = {
        ...this.errMsgObj,
        errName
      }
    }, // 清空姓名
    clearName() {
      this.$set(this.address, 'name', null)
    }, // 切换 电话 view / input
    tapInputTel() {
      this.validateName()
      setTimeout(() => {
        this.isFocusTel = true
      }, 300)
    },
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9]/g, '')
      // console.log('-----inputTel:', phoneStr)
      this.$set(this.address, 'phone', phoneStr)
      // this.address = {
      //   ...this.address,
      //   phone: phoneStr
      // }
      // this.SAddress = {
      //   ...this.SAddress,
      //   phone: phoneStr
      // }
      // this.SAddress = JSON.parse(JSON.stringify(this.address))
      this.validateTel()
    }, 100),

    blurTel() {
      const tel = this.address.phone
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9]/g, '')
      this.$set(this.address, 'phone', phoneStr)
      this.validateTel()
      setTimeout(() => {
        this.isFocusTel = false
      }, 200)
    },
    clearPhone() {
      this.$set(this.address, 'phone', null)
      // this.SAddress = {
      //   ...this.SAddress,
      //   phone: null
      // }
      // this.SAddress = JSON.parse(JSON.stringify(this.address))
      // this.setData({
      //   'address.phone': null
      // })
    },
    // 校验表单-电话
    validateTel() {
      const { phone } = this.address
      let errTel
      if (!phone) {
        errTel = '请填写推广人手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else if (!isMobile(phone)) {
        errTel = '手机号格式有误'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else {
        this.$set(this.errMsgObj, 'errTel', null)
      }
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    submit() {},
    concel() {}
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>
