<template>
  <view class="container">
    <view class="edit-address">
      <view class="edit-address-content">
        <!-- 地址解析 -->
        <analysis
          ref="analysis"
          v-model="intellAddress"
          :isSender="isSender"
          @picAnalysis="photoUpload"
          @input="inputTextarea($event)"
          @handleAnalysis="handleAnalysis"
        ></analysis>

        <view class="form-items-wrap">
          <item-top
            ref="itemTop"
            :isSender="isSender"
            :mode="mode"
            :isShowBook="isShowBook"
            @getWxAddress="getAddress('wechat')"
          ></item-top>
          <template v-if="true">
            <zto-name-input
              ref="ztoNameInput"
              v-model="SAddress.name"
              :isFocusName="isFocusName"
              :title="'姓名'"
              :maxlength="50"
              :placeholdStr="'请输入姓名'"
              :errName="errMsgObj.errName"
              @tapInputName="tapInputName"
              @clearName="clearName"
              @input="inputName"
              @blur="blurName"
            ></zto-name-input>
          </template>
          <template v-if="true">
            <zto-name-input
              ref="ztoNameInput"
              v-model="SAddress.phone"
              :isFocusName="isFocusTel"
              :title="'手机号'"
              :maxlength="16"
              :inputType="'text'"
              :placeholdStr="'请输入手机号或固话'"
              :errName="errMsgObj.errTel"
              @tapInputName="tapInputTel"
              @clearName="clearPhone"
              @input="inputTel"
              @blur="blurTel"
            ></zto-name-input>
          </template>
          <view class="address-wrap" :class="{ 'ibox-disable': downOrderType === 1 }">
            <view class="address-left">
              <view class="form-item">
                <view class="item-wrap">
                  <view class="label">省市区</view>
                  <view :class="['ibox', { 'ibox-err': errMsgObj.errRegion }]" @tap="showRegion">
                    <view class="ibox-cont regionW">
                      <view
                        v-if="SAddress.province || SAddress.city || SAddress.district"
                        name="editArea"
                        class="picker"
                        >{{ SAddress.province ? SAddress.province : '请选择省' }}-{{
                          SAddress.city ? SAddress.city : '市'
                        }}-{{ SAddress.district ? SAddress.district : '区' }}
                      </view>
                      <view v-else name="editArea" class="picker placeholder">请选择省市区 </view>
                    </view>
                  </view>
                  <image
                    class="arrow-right"
                    src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
                  ></image>
                </view>
                <view v-if="errMsgObj.errRegion" name="errArea" class="err-message">{{ errMsgObj.errRegion }}</view>
              </view>
            </view>
          </view>
          <view :class="{ 'ibox-disable': downOrderType === 1 }">
            <zto-name-input
              ref="ztoNameInput"
              v-model="SAddress.address"
              :isFocusName="isFocusAddress"
              :title="'详细地址'"
              :maxlength="100"
              :placeholdStr="'请输入详细地址'"
              :errName="errMsgObj.errAddress"
              :disabled="downOrderType === 1"
              @tapInputName="tapInputAddress"
              @clearName="clearAddress"
              @input="inputAddress"
              @blur="blurAddress"
              @locationAddress="getAddress('location')"
              ><template slot="location">
                <image
                  class="local-right-img"
                  style="width:32rpx;height:32rpx;margin-top:8rpx"
                  src="https://fscdn.zto.com/fs41/M07/F9/3C/CgRRbWTcfZGAEPp0AAANDCdMmE4737.png"
                ></image>
              </template>
            </zto-name-input>
          </view>
          <save-or-clear
            ref="saveOrClear"
            :mode="mode"
            :action="action"
            :isFirst="isFirst"
            :isSender="isSender"
            :isClear="isClear"
            :isDisabled="isDisabled"
            :saveAddress="saveAddress"
            @switchSave="switchSave"
            @clearData="clearData"
          ></save-or-clear>
        </view>
      </view>
    </view>
    <!-- :disabled="!canClickConfirm" -->
    <zto-submit-btn ref="submitBtns" :disabled="false" @submitBtn="submitBtn"></zto-submit-btn>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
    <!-- 授权弹窗 -->
    <zto-wx-auth
      :authVisible="authVisible"
      :canIUseGetUserProfile="canIUseGetUserProfile"
      @onCloseAuthPopup="onCloseAuthPopup"
      @getUserProfile="getUserProfile"
      @getUserInfo="getUserInfo"
    ></zto-wx-auth>
    <privacy-pop></privacy-pop>
  </view>
</template>
<script>
import analysis from './components/analysis/analysis'
import itemTop from './components/itemTop/itemTop'
import saveOrClear from './components/saveOrClear/saveOrClear'
import region from '@/components/region/region'
import ztoWxAuth from '@/components/zto-wx-auth/zto-wx-auth'
import { getPlatform } from '@/utils/compatible'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { locationCommon } from '@/pagesPackage/common/mixins/locationCommon'
import {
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
import { addOrUpdateAddress, batchAnalysisAddressEnhancedApi } from '@/api/address'
import { getPropertiesFromApollo } from '@/api/userInfo'

import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import { isAllFullS } from '@/utils/validateInfo'
import { REGEXP } from '@/utils/validation'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'

export default {
  name: 'newAddress',
  components: {
    PrivacyPop,
    analysis,
    itemTop,
    region,
    saveOrClear,
    ztoWxAuth
  },
  mixins: [commonMixin, locationCommon],
  data() {
    return {
      mobileRules: REGEXP.mobileOrPhone,
      pageName: 'editAddress',
      fromType: null, // 来源类型 // isEdit: 0, // 来源类型(edit) // receiverIndex: '', // edit: {}, // 表单数据
      isFocusName: false, // 是否聚焦 姓名
      isFocusTel: false, // 是否聚焦 电话
      isFocusAddress: false, // 是否聚焦 地址
      errMsgObj: {
        errName: '',
        errTel: '',
        errRegion: '',
        errAddress: ''
      },
      resValidate: false, // 校验提交表单
      isDisabled: false, // 是否 为默认地址 (默认地址不可手动取消)
      isSave: false, // 是否 设为默认地址 || 保存到收件人地址簿
      isClear: false, // 清空按钮是否显示
      cityIds: [], // 选中的省市区id
      platform: null,
      mode: null,
      index: null, // 传递过来的地址信息
      /**
       * 页面模式：
       * 1-编辑寄件人，2-编辑收件人，3-添加收件人，
       * 4-新建寄件人地址簿，5-新建收件人地址簿，6-编辑寄件人地址簿，
       * 7-编辑收件人地址簿，8-智能填写编辑，9-从编辑订单过来编辑寄件人
       */
      /**
       * 2-编辑收件人->收件人的索引，6-编辑寄件人地址簿 -> map的key + value数组的索引，
       * 7-编辑收件人地址簿 -> map的key + value数组的索引
       */

      address: {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        address: '',
        sendAddress: '',
        sendCity: '',
        sendCounty: '',
        sendMan: '',
        sendMobile: '',
        sendProvince: ''
      },
      SAddress: {},
      // 是否第一次填写寄件人地址
      isFirst: false, // 省市区选择器的值
      regionText: '请选择省-市-区', // 用户输入的智能填写
      intellAddress: '', // 是否保存到地址簿
      saveAddress: false, // 寄件码下单地址类型 1 是添加寄件地址 2 是编辑寄件地址 3是添加收件地址 4是编辑收件地址
      addressType: null,
      isLogin: false,
      isFirstSure: true,
      action: undefined, // c_port： C端打开的寄件码下单
      // 姓名错误提示
      // nameErrorTip: null,
      // 手机号错误提示
      // phoneErrorTip: null,
      // 省市区错误提示
      // regionErrorTip: null
      downOrderType: 2
    }
  },
  computed: {
    isSender() {
      const { mode } = this
      if (mode === 1 || mode === 4 || mode === 6 || mode === 9) return true
      return false
    },
    canClickConfirm() {
      // 存在错误消息
      if (
        this.errMsgObj &&
        (this.errMsgObj.errName || this.errMsgObj.errTel || this.errMsgObj.errRegion || this.errMsgObj.errAddress)
      ) {
        return false
      } // 所有项都未填，但无错误消息
      if (
        !this.address ||
        (!this.address.name &&
          !this.address.phone &&
          !this.address.province &&
          !this.address.city &&
          !this.address.district &&
          !this.address.address)
      ) {
        return false
      }
      return true
    },
    isShowBook() {
      const { mode, action } = this
      return mode !== 5 && mode !== 7 && mode !== 4 && mode !== 6 && action !== 'c_port'
    }
  },
  watch: {
    address: {
      handler(val) {
        // console.log('------address:', val)
        this.$nextTick(() => {
          if (!val) {
            this.SAddress = {}
            return
          }
          this.SAddress = JSON.parse(JSON.stringify(val))
        })
      },
      immediate: true,
      deep: true
    }
  },
  onLoad(options) {
    if (options.action) {
      this.action = options.action
    }
    if (options.downOrderType) {
      this.downOrderType = Number(options.downOrderType)
    }
    this.geOptions()
    this.platform = getPlatform()
    this.mode = parseInt(options.mode)
    this.index = options.index ? options.index : null
    const address = options.address ? JSON.parse(decodeURIComponent(options.address)) : {}
    this.address = address
    this.intellAddress = options.intellAddress ? JSON.parse(decodeURIComponent(options.intellAddress)) : ''
    this.isFirst = !uni.getStorageSync('firstNewAddress')
    this.addressType = parseInt(options.addressType)
    this.setNaviTitle(this.mode)
    this.regionText =
      address.province && address.city && address.district
        ? `${address.province}-${address.city}-${address.district}`
        : '请选择省-市-区'
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res

    this.getCurrentData() // 检验
    this.isClearAble() // 判断是否高亮 “清空”
    if (isHasInfo(this.address)) {
      this.validateForm()
    }
  },
  onUnload() {},
  methods: {
    // 获取极速理赔是否可支持
    geOptions() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.orderPhoneRegex'
      }).then(res => {
        if (res.status) {
          this.mobileRules = res.result || REGEXP.mobileOrPhone
        } else {
          this.mobileRules = REGEXP.mobileOrPhone
        }
      })
    },
    setNaviTitle(mode) {
      switch (mode) {
        case 1:
          uni.setNavigationBarTitle({
            title: '填写寄件人'
          })
          this.saveAddress = this.isFirst
          break
        case 2:
          uni.setNavigationBarTitle({
            title: '编辑收件人'
          })
          break
        case 3:
          uni.setNavigationBarTitle({
            title: '添加收件人'
          })
          if (this.intellAddress) {
            this.intellAnalysis()
          }
          break
        case 4:
          uni.setNavigationBarTitle({
            title: '新建寄件人地址'
          })
          break
        case 5:
          uni.setNavigationBarTitle({
            title: '新建收件人地址'
          })
          break
        case 6:
          uni.setNavigationBarTitle({
            title: '编辑寄件人地址'
          })
          this.saveAddress = this.address.isDefault
          break
        case 7:
          uni.setNavigationBarTitle({
            title: '编辑收件人地址'
          })
          break
        case 8:
          uni.setNavigationBarTitle({
            title: '核对地址'
          })
          if (this.intellAddress) {
            this.intellAnalysis()
          }
          break
        case 9:
          uni.setNavigationBarTitle({
            title: '编辑寄件人地址'
          })
          break
        case 12:
          uni.setNavigationBarTitle({
            title: '填写寄件人'
          })
          this.saveAddress = false
          break
        case 13:
          uni.setNavigationBarTitle({
            title: '编辑寄件人地址'
          })
          break
        case 14:
          uni.setNavigationBarTitle({
            title: '编辑收件人地址'
          })
          break
        default:
          break
      }
    },
    getReceiverInfo(address) {
      this.address = { ...address }
      this.SAddress = JSON.parse(JSON.stringify(this.address))
    },
    getSenderInfo(address) {
      this.address = { ...address }
      this.SAddress = JSON.parse(JSON.stringify(this.address))
    },
    getCurrentData() {
      const pages = getCurrentPages()
      const currPage = pages[pages.length - 1]

      if (currPage && currPage.data) {
        if (currPage.data.regionText) {
          this.regionText = currPage.data.regionText
        }
        if (currPage.data.intellAddress) {
          this.intellAddress = currPage.data.intellAddress
        }
        if (currPage.data.address && currPage.data.address.name) {
          this.address = { ...currPage.data.address }
          this.SAddress = JSON.parse(JSON.stringify(this.address))
        }
      }
    },
    // fix: 支付宝小程序启用小程序基础库2.0编译时，textarea不触发blur事件
    handleTapContainer() {
      if (this.platform === 'alipay' && this.$refs.analysis.isFocus) {
        this.$refs.analysis.isFocus = false
      }
    }, // 图片解析
    photoUpload() {
      uni.chooseImage({
        count: 1, // 默认9
        sizeType: ['compressed'], // 可以指定是原图还是压缩图，默认二者都有
        sourceType: ['album', 'camera'], // 可以指定来源是相册还是相机，默认二者都有

        success(res) {
          const src = res.tempFilePaths[0]
          uni.navigateTo({
            url: `/my/photoUpdate/photoUpdate?from=newAddress&src=${src}`
          })
        }
      })
    },
    // 智能解析
    intellAnalysis() {
      const reg = /[\;\；]/g
      let before = this.intellAddress.split(reg)
      before = before && Array.isArray(before) ? before : []
      for (let i = 0; i < before.length; i++) {
        if (isBlank(before[i])) {
          before.splice(i--, 1)
        }
      }
      const param = {
        text: before.join(';')
      }
      batchAnalysisAddressEnhancedApi(param)
        .then(res => {
          if (res.status && res.result && Array.isArray(res.result) && res.result.length > 0) {
            const temp = res.result[0]
            parseAddAddress(temp)
            this.$refs.regionRef.updateRegion() // const address = this.address
            const address = {}
            if (temp.name) {
              address.name = temp.name
            }
            if (temp.phone) {
              address.phone = temp.phone
            }
            // 优惠寄不能修改地址
            if (this.downOrderType !== 1) {
              if (temp.province) {
                address.province = temp.province
              }
              if (temp.city) {
                address.city = temp.city
              }
              if (temp.district) {
                address.district = temp.district
              }
              if (temp.address) {
                address.address = temp.address.slice(0, 100)
              }
              this.regionText =
                temp.province && temp.city && temp.district
                  ? `${temp.province}-${temp.city}-${temp.district}`
                  : '请选择省-市-区'
            }
            this.address = {
              ...this.address,
              ...address
            }

            // 效验
            this.validateForm()
            this.isClearAble()
            showTip('识别成功', '', 2000)
          } else {
            showTip('智能解析失败，请重试', '', 2000)
          }
        })
        .catch(e => {
          console.warn(`智能解析失败：${e}`)
        })
    },
    getAddress(type) {
      if (type === 'wechat') {
        // this.getAuthorizeInfo('address')
        if (this.mode === 13) {
          uni.navigateTo({
            url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=13'
          })
          return
          // uni.navigateTo({
          //   url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=14&address=${encodeURIComponent(
          //     JSON.stringify(this.address)
          //   )}`
          // })
        }
        if (this.mode === 14) {
          uni.navigateTo({
            url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=14&address=${encodeURIComponent(
              JSON.stringify(this.address)
            )}`
          })
          return
        }
        if (this.isSender) {
          uni.navigateTo({
            url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=10&address=${encodeURIComponent(
              JSON.stringify(this.address)
            )}`
          })
        } else {
          uni.navigateTo({
            url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=10'
          })
        }
      } else if (type === 'location') {
        if (this.downOrderType === 1) return
        this.getAuthorizeInfo('userLocation')
      }
    },
    // 打开地图选择位置x
    locationAddress() {
      uni.chooseLocation({
        success: res => {
          batchAnalysisAddressEnhancedApi({
            text: res.address
          })
            .then(res => {
              if (res.status && res.result && Array.isArray(res.result) && res.result.length > 0) {
                const temp = res.result[0]
                parseAddAddress(temp)
                this.$refs.regionRef.updateRegion()
                this.address = {
                  ...this.address,
                  province: temp.province,
                  city: temp.city,
                  district: temp.district,
                  address: temp.address
                }
                this.regionText =
                  temp.province && temp.city && temp.district
                    ? `${temp.province}-${temp.city}-${temp.district}`
                    : '请选择省-市-区'
                this.validateForm()
              }
            })
            .catch(err => {
              showTip('定位失败，请重试', '', 2000)
            })
        }
      })
    },
    // 获取微信用户收获地址
    getWxAddress() {
      var that = this // 小程序自带收货地址
      uni.chooseAddress({
        success(res) {
          const data = res
          if (
            data.provinceName === '上海市' ||
            data.provinceName === '北京市' ||
            data.provinceName === '天津市' ||
            data.provinceName === '重庆市'
          ) {
            data.provinceName = data.provinceName.substring(0, 2)
          } // console.log(data) // 定义地址信息
          var addressInfo = {
            name: data.userName,
            phone: data.telNumber,
            province: data.provinceName,
            city: data.cityName,
            district: data.countyName,
            address: data.detailInfo
          }
          that.address = {
            ...that.address,
            ...addressInfo
          }
          that.regionText = `${data.provinceName}-${data.cityName}-${data.countyName}`
        }
      })
    }, // 输入
    inputTextarea(e) {
      this.$nextTick(() => {
        this.intellAddress = e
      })
    },
    handleAnalysis() {
      this.intellAnalysis()
    },
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.regionText = `${province}-${city}-${district}`
      this.address = {
        ...this.address,
        province,
        city,
        district
      }
      this.$refs.regionRef.hideRegion()
      this.isClearAble()
      this.validateRegion()
    },
    // 取消省市区选择
    cancelRegion() {
      setTimeout(() => {
        this.regionVisible = false
      }, 100)
    }, // 切换 姓名 view / input
    tapInputName() {
      setTimeout(() => {
        this.isFocusName = true
      }, 300)
    },
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 50) {
        val = val.slice(0, 50)
      }
      this.address = {
        ...this.address,
        name: val
      }
      this.isClearAble()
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
      if (this.isFirstSure) return
      const { name } = this.address
      let errName
      if (!name) {
        errName = '请填写姓名'
      } else if (name && name.length > 50) {
        errName = '姓名不能超过50个字'
      }
      this.errMsgObj = {
        ...this.errMsgObj,
        errName
      }
    }, // 清空姓名
    clearName() {
      this.setData({
        'address.name': null
      })
    }, // 切换 电话 view / input
    tapInputTel() {
      this.validateName()
      setTimeout(() => {
        this.isFocusTel = true
      }, 300)
    },
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      // console.log('-----inputTel:', phoneStr)
      this.address = {
        ...this.address,
        phone: phoneStr
      }
      this.SAddress = {
        ...this.SAddress,
        phone: phoneStr
      }
      this.SAddress = JSON.parse(JSON.stringify(this.address))

      this.isClearAble()
      this.validateTel()
    }, 100),

    blurTel() {
      const tel = this.address.phone
      this.$nextTick(() => {
        this.address = {
          ...this.address,
          phone: filterSpaceAll(tel).replace(/[^0-9-]/g, '')
        }
        this.isClearAble()
        this.validateTel()
      })
      setTimeout(() => {
        this.isFocusTel = false
      }, 200)
    },
    // 校验表单-电话
    validateTel() {
      if (this.isFirstSure) return
      const { phone } = this.address
      let errTel
      const zes = `(${this.mobileRules})`
      const reg = new RegExp(zes, 'gi')
      const credFlag = reg.exec(phone)
      // const reg = new RegExp(String.raw`${this.mobileRules}`, 'g')
      console.log('RegExp =====', reg)
      if (!phone) {
        errTel = '请填写手机号'
        this.errMsgObj = {
          ...this.errMsgObj,
          errTel
        }
      } else if (!isVirtualTelS(phone) && !credFlag) {
        errTel = '手机号格式有误'
        getApp().globalData.zcatTrack('手机号格式有误', phone)
        this.errMsgObj = {
          ...this.errMsgObj,
          errTel
        }
      } else {
        this.errMsgObj = {
          ...this.errMsgObj,
          errTel: null
        }
      }
    }, // 校验表单-省市区
    validateRegion() {
      if (this.isFirstSure) return
      const { province, city, district } = this.address
      let errRegion
      if (!province || city === '市' || !city || !district || district === '区') {
        errRegion = '请选择省市区'
      } else {
        const validateRes = validateAddress(province, city, district)
        if (validateRes) {
          errRegion = `请选择正确的${validateRes}信息`
        }
      }
      this.errMsgObj = {
        ...this.errMsgObj,
        errRegion
      }
    }, // 清空电话
    clearPhone() {
      this.address = {
        ...this.address,
        phone: null
      }
      this.SAddress = {
        ...this.SAddress,
        phone: null
      }
      this.SAddress = JSON.parse(JSON.stringify(this.address))
      // this.setData({
      //   'address.phone': null
      // })
    }, // 是否保存地址簿
    switchSave() {
      // 如果是第一次填写寄件人地址，强制设置为默认寄件地址
      if (this.mode == 1 && this.isFirst) {
        return
      }
      if (!this.isDisabled) {
        this.saveAddress = !this.saveAddress
      }
    }, // 清空 信息
    clearData() {
      if (!this.isClear) return
      this.isClear = false
      this.address = {
        name: '',
        phone: '',
        province: '',
        city: '',
        district: '',
        address: '',
        sendAddress: '',
        sendCity: '',
        sendCounty: '',
        sendMan: '',
        sendMobile: '',
        sendProvince: ''
      }
      // 清空 缓存中 图片识别解析出来的地址信息
      if (this.$refs.analysis) {
        this.$refs.analysis.clearSimgAnsAddress()
      }
      this.errMsgObj = {
        errName: '',
        errTel: '',
        errRegion: '',
        errAddress: ''
      }
    }, // 切换 地址 view / input
    tapInputAddress() {
      if (this.downOrderType === 1) return
      this.validateName()
      this.validateTel()
      this.validateRegion()
      setTimeout(() => {
        this.isFocusAddress = true
      }, 300)
    },
    inputAddress(e) {
      let val = e
      if (val && val.length > 100) {
        val = val.slice(0, 100)
      }
      this.address = {
        ...this.address,
        address: val
      }
      this.isClearAble()
      this.validateDetailAddress()
    },
    blurAddress() {
      const address = this.address.address
      this.$nextTick(() => {
        if (address) {
          this.address = {
            ...this.address,
            address: filterSpace(filterEmoji(address))
          }
        }
        this.validateDetailAddress()
      })
      setTimeout(() => {
        this.isFocusAddress = false
      }, 200)
    },
    // 清空详细地址
    clearAddress() {
      // 优惠寄不让编辑地址
      if (this.downOrderType === 1) return
      this.setData({
        'address.address': null
      })
    },
    // 校验表单-地址详情
    validateDetailAddress() {
      if (this.isFirstSure) return
      const { address } = this.address
      let errAddress
      if (!address) {
        errAddress = '请填写详细地址'
      } else if ([1, 4, 6, 9].includes(this.mode) && address.length < 3) {
        errAddress = '详细地址至少输入3个字符'
      } else if (![1, 4, 6, 9].includes(this.mode) && address.length < 4) {
        errAddress = '详细地址至少输入4个字符'
      } else if (address && address.length > 100) {
        errAddress = '详细地址不能超过100位字符'
      }
      this.errMsgObj = {
        ...this.errMsgObj,
        errAddress
      }
      console.log('-----1111:', this.errMsgObj)
    },
    showRegion() {
      // 优惠寄订单不可以编辑地址，只能编辑姓名和手机号
      if (this.downOrderType === 1) return
      this.$refs.regionRef.showRegion()
    }, // 判断是否高亮 “清空”
    isClearAble() {
      if (isHasInfo(this.address)) {
        this.isClear = true
      } else {
        this.isClear = false
      }
    }, // 校验表单
    validateForm() {
      if (!this.isFirstSure) {
        this.blurName() // 姓名 失焦 正则
        this.blurAddress() // 地址 失焦
        this.validateTel() // 电话
        this.validateRegion() // 省市区
      }
    },
    getCutPicInfo(e) {
      this.address = {
        ...this.address,
        ...e.userInfo
      }
      this.regionText = e.regionText
      this.intellAddress = e.intellAddress
    },
    getReceiverInfo(e) {
      this.address = {
        ...this.address,
        ...e
      }
    },
    submitBtn() {
      this.isFirstSure = false
      // 登录
      this.blurTel()
      this.validateForm()
      this.validateDetailAddress()
      const { errName, errTel, errRegion, errAddress } = this.errMsgObj
      if (errName || errTel || errRegion || errAddress) {
        // showTip(errTel, '', 2000)
        return
      }
      if (!(errName || errTel || errRegion || errAddress)) {
        const validateRes = validateAddress(this.address.province, this.address.city, this.address.district)
        if (validateRes !== '') {
          const title = `请选择正确的${validateRes}信息`
          showTip(title, '', 2000)
          return
        }
        this.submitInfo()
      }
    },
    submitInfo() {
      if (this.addressType) {
        this.sendCodeAddress(this.addressType)
      } else {
        switch (this.mode) {
          case 1:
            this.mode1()
            break

          case 2:
            this.mode2()
            break

          case 3:
            this.mode3()
            break

          case 4:
            this.mode4()
            break

          case 5:
            this.mode5()
            break

          case 6:
            this.mode6()
            break

          case 7:
            this.mode7()
            break

          case 8:
            this.mode8()
            break

          case 9:
            this.mode9()
            break
          case 10:
            this.mode10()
            break
          case 12:
            this.mode12()
            break
          case 13:
            this.mode13()
            break
          case 14:
            this.mode14()
            break
          default:
            break
        }
      }
    }, // 寄件码地址处理
    sendCodeAddress(addressType) {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (lastPage) {
        const { province, city, district, address, name, phone } = { ...this.address }
        if (addressType === 1 || addressType === 2) {
          lastPage.setData({
            hasSendAddress: true,
            sendAddress: {
              sendProv: province,
              sendCity: city,
              sendCountry: district,
              sendAddress: address,
              sendName: name,
              sendMobile: phone
            }
          })
        }

        if (addressType === 3 || addressType === 4) {
          lastPage.setData({
            hasReceiveAddress: true,
            receiveAddress: {
              receiveProv: province,
              receiveCity: city,
              receiveCountry: district,
              receiveAddress: address,
              receiveName: name,
              receiveMobile: phone
            }
          })
        } // 寄件地址多选编辑
        if (addressType === 5) {
          const receive =
            lastPage.data && lastPage.data.receive && Array.isArray(lastPage.data.receive) ? lastPage.data.receive : []
          const { index, ...adressRest } = this.address
          receive[index] = { ...receive[index], ...adressRest }
          lastPage.setData({
            receive
          })
        }
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 编辑退货寄件人
    async mode12() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (this.address.id) {
        delete this.address.id
      }
      if (lastPage) {
        lastPage.$vm.getSenderInfo(this.address)
      }
      uni.navigateBack({
        delta: 1
      })
    },

    // 编辑寄件人
    async mode1() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (this.address.id) {
        delete this.address.id
      }
      if (this.saveAddress) {
        const res = await this.saveSendAddress(true)
        if (!res) {
          return
        }
      }
      if (lastPage) {
        lastPage.$vm.getSenderInfo(this.address)
        // lastPage.setData({
        //   send: this.address
        // })
      }

      uni.setStorageSync('invitationOrderSend', this.address)
      uni.setStorageSync('firstNewAddress', 'not')
      uni.navigateBack({
        delta: 1
      })
    }, // 编辑收件人
    async mode2() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (this.address.id) {
        delete this.address.id
      }
      if (this.saveAddress) {
        const res = await this.saveReceiveAddress()
        if (!res) {
          return
        }
      }
      if (!lastPage || !lastPage.data || !lastPage.data.receive) {
        uni.navigateBack({
          delta: 1
        })
        return
      }
      if (this.index === 'copy') {
        let receive = lastPage.data.receive
        const data = { ...this.address, goodsType: '生活用品', packageCount: 1, weight: 1, remark: '' }
        if (receive[0].name) {
          receive.push(data)
        } else {
          receive = [data]
        }

        lastPage.setData({
          receive
        })
        uni.setStorageSync('newOrderRecieve', receive)
      } else {
        let lastReceive = lastPage.data.receive
        lastReceive = lastReceive || [{}]
        const address = lastReceive[this.index] || {}
        lastPage.setData({
          [`receive[${this.index}]`]: {
            ...this.address,
            goodsType: address.goodsType || '生活用品',
            packageCount: address.packageCount || 1,
            weight: address.weight || 1,
            remark: address.remark || ''
          }
        })
        uni.setStorageSync('newOrderRecieve', lastReceive)
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 添加收件人
    async mode3() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]
      const modelGoodsInfo = lastPage.data.modelGoodsInfo
      let address = this.address || {}
      address.goodsType = '生活用品'
      address.weight = 1
      address.packageCount = 1
      address.remark = '' // 保存到收件人地址簿
      if (modelGoodsInfo) {
        address = { ...address, ...modelGoodsInfo }
      }
      if (this.saveAddress) {
        const res = await this.saveReceiveAddress()
        if (!res) {
          return
        }
      }
      if (lastPage) {
        let receive =
          lastPage.data && lastPage.data.receive && Array.isArray(lastPage.data.receive) ? lastPage.data.receive : []
        if (receive && Array.isArray(receive) && receive.length === 1) {
          const remark = receive[0].remark
          receive = this.validateNull(receive)
          if (receive.length === 0 && remark) {
            address.remark = remark
          }
        } else {
          receive = this.validateNull(receive)
        }
        receive.push(address)
        lastPage.setData({
          receive
        })
        uni.setStorageSync('newOrderRecieve', receive)
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 新建寄件人地址簿
    async mode4() {
      const res = await this.saveSendAddress(this.saveAddress)

      if (!res) {
        return
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 新建收件人地址簿
    async mode5() {
      const res = await this.saveReceiveAddress()

      if (!res) {
        return
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 编辑寄件人地址簿
    async mode6() {
      const res = await this.updateSendAddress(this.saveAddress)
      if (!res) {
        return
      }

      uni.navigateBack({
        delta: 1
      })
    }, // 编辑收件人地址簿

    async mode7() {
      const res = await this.updateReceiveAddress()

      if (!res) {
        return
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 智能填写编辑
    mode8() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]

      if (lastPage) {
        lastPage.setData({
          [`before[${this.index}]`]: this.intellAddress,
          [`after[${this.index}]`]: this.address
        })
      }

      uni.navigateBack({
        delta: 1
      })
    },
    // 编辑订单中的编辑寄件人
    async mode9() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]
      if (lastPage) {
        if (this.address.id) {
          delete this.address.id
        }

        if (this.saveAddress) {
          const res = await this.saveSendAddress(true)

          if (!res) {
            return
          }
        }

        lastPage.setData({
          'address.sendAddress': this.address.address,
          'address.sendCity': this.address.city,
          'address.sendCounty': this.address.district,
          'address.sendMan': this.address.name,
          'address.sendMobile': this.address.phone,
          'address.sendProvince': this.address.province
        })
        uni.setStorageSync('firstNewAddress', 'not')
      }
      uni.navigateBack({
        delta: 1
      })
    },
    // 编辑订单中的编辑寄件人
    async mode10() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]
      if (lastPage) {
        if (this.address.id) {
          delete this.address.id
        }
        if (this.saveAddress) {
          const res = await this.saveReceiveAddress()
          if (!res) {
            return
          }
        }

        lastPage.setData({
          'address.recAddress': this.address.address,
          'address.recCity': this.address.city,
          'address.recCounty': this.address.district,
          'address.recMan': this.address.name,
          'address.recMobile': changeTel(this.address.phone),
          'address.recProvince': this.address.province
        })
      }
      uni.navigateBack({
        delta: 1
      })
    },
    // 保存地址到寄件人地址簿
    async saveSendAddress(isDefault) {
      const { name, phone, province, city, district, address } = this.address
      const reg = new RegExp(this.mobileRules, 'g')
      const res = await addOrUpdateAddress({
        type: 1,
        name,
        phone: isMobile(phone) || isVirtualTelS(phone) ? '' : changeTel(phone),
        mobile: isMobile(phone) || isVirtualTelS(phone) ? phone : '',
        province,
        city,
        country: district,
        detail: address,
        isdefault: isDefault ? 1 : 0,
        isEffective: 1
      })
      if (!res.status) {
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
        return false
      }
      return true
    },
    // 保存地址到收件人地址簿
    async saveReceiveAddress() {
      const res = await addOrUpdateAddress({
        type: 2,
        name: this.address.name,
        phone: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: 0
      })
      if (!res.status) {
        if (this.mode === 2) {
          // 编辑收件人 产品让不拦截 后端暂不修改

          return true
        }
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
        return false
      }

      return true
    },
    // 编辑退货取回订单中的编辑寄件人
    async mode13() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]
      if (lastPage) {
        if (this.address.id) {
          delete this.address.id
        }

        if (this.saveAddress) {
          const res = await this.saveReceiveAddress()

          if (!res) {
            return
          }
        }
        lastPage && lastPage.$vm && lastPage.$vm.getSenderInfo && lastPage.$vm.getSenderInfo(this.address)
      }
      uni.navigateBack({
        delta: 1
      })
    },
    // 编辑退货取回订单中的编辑收件人人
    async mode14() {
      const pages = getCurrentPages()
      const lastPage = pages[pages.length - 2]
      if (lastPage) {
        if (this.address.id) {
          delete this.address.id
        }

        if (this.saveAddress) {
          const res = await this.saveSendAddress(false)
          if (!res) {
            return
          }
        }
        lastPage && lastPage.$vm && lastPage.$vm.getReceiverInfo && lastPage.$vm.getReceiverInfo(this.address)
      }
      uni.navigateBack({
        delta: 1
      })
    },
    // 更新寄件人地址簿
    async updateSendAddress(isdefault) {
      const res = await addOrUpdateAddress({
        id: this.address.id,
        type: 1,
        name: this.address.name,
        phone: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: isdefault ? 1 : 0
      })

      if (!res.status) {
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
        return false
      }
      return true
    },
    // 更新收件人地址簿
    async updateReceiveAddress() {
      const res = await addOrUpdateAddress({
        id: this.address.id,
        type: 2,
        name: this.address.name,
        phone: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? '' : changeTel(this.address.phone),
        mobile: isMobile(this.address.phone) || isVirtualTelS(this.address.phone) ? this.address.phone : '',
        province: this.address.province,
        city: this.address.city,
        country: this.address.district,
        detail: this.address.address,
        isdefault: 0
      })

      if (!res.status) {
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
        return false
      }

      return true
    },
    validateNull(receive) {
      if (receive && Array.isArray(receive)) {
        for (let i = 0; i < receive.length; i++) {
          const flag = isAllFullS(receive[i])
          if (!flag) {
            receive.splice(i--, 1)
          }
        }
        return receive
      }
      return []
    }
  }
}
</script>

<style lang="scss" scoped>
@import './newAddress.scss';

.ibox {
  &.disabled {
    .ibox-cont {
      color: #999;
    }
  }
}

.sender-virtual-content {
  font-size: 30rpx;
  line-height: 40rpx;
  color: #333;
  padding: 0 54rpx 45rpx;
  text-align: center;
}

.receiver-virtual-content {
  font-size: 30rpx;
  line-height: 40rpx;
  color: #333;
  padding: 10rpx 14rpx 20rpx;
  text-align: center;
}
</style>
