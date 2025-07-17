<template>
  <view class="container">
    <view class="edit-address">
      <view class="edit-address-content">
        <view class="form-items-wrap">
          <view class="itemWrap">
            <view class="itemTitle">模板名称<text class="requred">*</text></view>
            <zto-name-input
              ref="ztoNameInputrt"
              v-model="modifyForm.templateName"
              class="templateName"
              :isFocusName="fouceObj.templateName"
              :title="null"
              :lableWidth="0"
              :placeholdStr="'请输模板名称，最多10个字符'"
              :errName="errMsgObj.templateName"
              @tapInputName="taptemplateName('templateName')"
              @clearName="cleartemplateName('templateName')"
              @blur="blurName"
              @input="inputtemplateName"
            ></zto-name-input>
          </view>
          <view v-if="inDiscountBillActivity" class="itemWrap">
            <view class="itemTitle">
              <view class="itemTitle-left">中通优惠寄</view>
              <switch
                class="switchclass"
                :checked="open"
                color="#0659EE"
                :disabled="!inDiscountBillActivity"
                @change="switchChange"
              ></switch>
            </view>
          </view>
          <view class="itemWrap">
            <view class="itemTitle">
              <view class="itemTitle-left">寄件信息</view>
              <view class="info-book" @tap="getWxAddress">
                <image
                  class="info-book-img"
                  src="https://fscdn.zto.com/fs41/M06/67/D6/CgRReWTcfZGAJpIAAAAIj_q8Byg794.png"
                  mode=""
                />
                <view class="book-txt">地址簿</view>
              </view>
            </view>
            <view v-if="inDiscountBillActivity && open" class="tips">中通优惠寄不支持客户修改寄件地址</view>
            <view v-else class="tips alert">寄件姓名、手机号、地址可根据需要来填写某一项或全部信息</view>
            <view>
              <zto-name-input
                ref="ztoNameInput"
                v-model="modifyForm.name"
                :isFocusName="fouceObj.isFocusName"
                :title="'姓名'"
                :maxlength="50"
                :placeholdStr="'请输入姓名'"
                :errName="errMsgObj.errName"
                @tapInputName="tapInputName('isFocusName')"
                @clearName="clearName('name')"
                @input="inputName"
                @blur="blurName1"
              ></zto-name-input>
            </view>
            <view>
              <zto-name-input
                ref="ztoNameInput"
                v-model="modifyForm.phone"
                :isFocusName="fouceObj.isFocusTel"
                :title="'手机号'"
                :maxlength="16"
                :inputType="'text'"
                :placeholdStr="'请输入手机号或固话'"
                :errName="errMsgObj.errTel"
                @tapInputName="tapInputTel('isFocusTel')"
                @clearName="clearPhone('phone')"
                @input="inputTel"
                @blur="blurTel"
              ></zto-name-input>
            </view>
            <view class="address-wrap">
              <view class="address-left">
                <view class="form-item">
                  <view class="item-wrap">
                    <view class="label">省市区</view>
                    <view :class="['ibox', { 'ibox-err': errMsgObj.errRegion }]" @tap="showRegion">
                      <view class="ibox-cont regionW">
                        <view
                          v-if="modifyForm.province || modifyForm.city || modifyForm.district"
                          name="editArea"
                          class="picker"
                          >{{ modifyForm.province ? modifyForm.province : '请选择省' }}-{{
                            modifyForm.city ? modifyForm.city : '市'
                          }}-{{ modifyForm.district ? modifyForm.district : '区' }}
                        </view>
                        <view v-else name="editArea" class="picker placeholder">请选择省市区 </view>
                      </view>
                    </view>
                    <i-icon class="entericon" type="enter" :size="40" color="#C2C4C8" style="display: flex" />
                  </view>
                  <view v-if="errMsgObj.errRegion" name="errArea" class="err-message">{{ errMsgObj.errRegion }}</view>
                </view>
              </view>
            </view>
            <view>
              <zto-name-input
                ref="ztoNameInput"
                v-model="modifyForm.address"
                class="adress"
                :isFocusName="fouceObj.address"
                :title="'详细地址'"
                :maxlength="50"
                :minlength="2"
                :placeholdStr="'请输入详细地址'"
                :errName="errMsgObj.errAddress"
                @tapInputName="taptemplateName('address')"
                @clearName="cleartemplateName('address')"
                @input="inputAddress"
                @blur="blurAddress"
              >
              </zto-name-input>
            </view>
          </view>
          <view class="itemWrap">
            <view class="info" @tap.stop.prevent="goObjectInfo">
              <text class="label">物品信息<text v-if="downOrderType == 2">及\n增值服务</text></text>
              <text v-if="getObjectInfo === 'noResult'" class="changeGoods">请选择</text>
              <text v-else class="service serviceAndIncrement ellipsis-1"> {{ getObjectInfo }} </text>
              <i-icon class="entericon" type="enter" :size="40" color="#C2C4C8" style="display: flex" />
            </view>
          </view>
          <view v-if="downOrderType === 1 && inDiscountBillActivity" class="itemWrap">
            <view class="item-type-title">取件类型</view>
            <view
              v-for="(item, index) in pickupList"
              :key="index"
              class="item-type"
              :class="item.value === schedulePickUpTimeRangeType && 'checked'"
              @click="onSelectpickupOptionDateType(item)"
            >
              <text class="item-type-left">{{ item.title }}</text>
              <text class="item-type-info">{{ item.info }}</text>
              <img
                v-if="schedulePickUpTimeRangeType === item.value"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:701f95ea8ecf45d3923f013def45d2aa.png"
                class="checked-icon"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
    <zto-submit-btn ref="submitBtns" :disabled="false" @submitBtn="submitBtn"></zto-submit-btn>
    <!-- 省-市-区选择弹框 -->
    <region ref="regionRef" :region-txt="regionText" @confirmDate="confirmRegion" @cancel="cancelRegion"></region>
  </view>
</template>
<script>
import { mapGetters, mapActions } from 'vuex'
import region from '@/components/region/region'
import { commonMixin } from '@/utils/mixins/commonMixin'
import { locationCommon } from '@/pagesPackage/common/mixins/locationCommon'
import { debounce, validateAddress, parseAddAddress, isHasInfo, showTip, isVirtualTelS } from '@/utils/util'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'
import iIcon from '@/components/icon/index'
import { REGEXP } from '@/utils/validation'
import { filterSpace, filterEmoji, filterSpaceAll } from '@/utils/regExps'
import {
  createSendingCodeTemplateApi,
  generateSendingCodeByTemplateApi,
  updateSendingCodeApi
} from '@/api/optimize/optimize'
import { canSupportTwoHourOrderApi } from '@/api/billActivity/activityApi'
import { getPropertiesFromApollo } from '@/api/userInfo'

const TYPE_ENUMS = {
  DAILY: 1, // 当日取
  REGULAR: 2 // 定时取
}
export default {
  name: 'AddModel',
  components: { region, iIcon },
  mixins: [commonMixin, locationCommon],
  data() {
    return {
      downOrderType: 1, // 下单类型1、总对总类型2、普通订单类型
      pickupList: [
        {
          title: '当日取',
          info: '下单后业务员联系您预约取件时间',
          value: TYPE_ENUMS.DAILY
        },
        {
          title: '定时取',
          info: '客户下单后最近2小时取件',
          value: TYPE_ENUMS.REGULAR
        }
      ],
      pickupOptionDateType: 1,
      schedulePickUpTimeRangeType: 1, // 预约取件选择时间1.当日2.定时
      isFocusAddress: false, // 是否聚焦 地址
      mobileRules: REGEXP.mobileOrPhone,
      modifyForm: {
        name: null,
        phone: null,
        templateName: null,
        address: null,
        province: null,
        city: null,
        district: null
      },
      goodsInfo: {},
      fouceObj: {
        templateName: false,
        address: false,
        isFocusName: false, // 是否聚焦 姓名
        isFocusTel: false
      },
      errMsgObj: {
        templateName: '',
        errName: '',
        errTel: '',
        errRegion: '',
        errAddress: ''
      },
      cityIds: [], // 选中的省市区id
      mode: 'add',
      regionText: '请选择省-市-区', // 用户输入的智能填写
      isLogin: false,
      isFirstSure: true,
      wxUser: {},
      encryptId: null,
      setStatus: false,
      timeRangeList: [],
      statusCode: 200
    }
  },
  computed: {
    ...mapGetters(['inDiscountBillActivity']),
    open() {
      return this.downOrderType === 1
    },
    getObjectInfo() {
      const { packageCount, weight, goodsType, daishouMoney, baojiaMoney, daofuMoney } = this.goodsInfo
      if (goodsType && weight) {
        const str1 = `${weight}kg ${goodsType}`
        const str2 = daishouMoney ? `代收${daishouMoney}元` : ''
        const str3 = baojiaMoney ? `保价${baojiaMoney}元` : ''
        const str4 = daofuMoney ? `到付${daofuMoney}元` : ''
        if (this.downOrderType === 1) {
          return `${str1}`
        }
        return `${str1} ${str2} ${str3} ${str4}`
      }
      return `noResult`
    }
  },
  watch: {
    modifyForm: {
      handler(val) {
        this.canSupportTwoHourOrder()
      },
      immediate: true,
      deep: true
    }
  },
  onLoad(options) {
    this.geOptions()

    if (uni.getStorageSync('shareUserInfo')) {
      this.wxUser = uni.getStorageSync('shareUserInfo')
    } else {
      this.wxUser = {
        avatarUrl: 'https://fscdn.zto.com/fs21/M02/49/68/CgRRhGOYLPOAcnGPAAAN75Th1oo411.png',
        nickName: '微信用户'
      }
    }
    uni.showLoading()
    this.initDiscountBillActivityInfo()
    if (options && options.encryptId) {
      this.mode = options.mode
      this.encryptId = options.encryptId
      this.quertModelDetail()
      this.setNaviTitle()
      return
    }
    this.setNaviTitle()
    this.canSupportTwoHourOrder()
    setTimeout(() => {
      this.downOrderType = this.inDiscountBillActivity ? 1 : 2
      uni.hideLoading()
    }, 400)
  },
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res

    this.getCurrentData() // 检验
  },
  onUnload() {},
  methods: {
    ...mapActions(['initDiscountBillActivityInfo']),
    switchChange(e) {
      if (!this.inDiscountBillActivity) {
        uni.navigateTo({
          url: '/pagesActivity/discountActivity/index'
        })
      } else {
        console.log(e, '=========')
        if (e && e.detail.value) {
          this.downOrderType = 1
          this.schedulePickUpTimeRangeType = e.detail.value ? 1 : ''
          this.goodsInfo = {
            ...this.goodsInfo,
            daishouMoney: null,
            baojiaMoney: null,
            daofuMoney: null
          }
        } else {
          this.downOrderType = 2
        }
      }
    },
    onSelectpickupOptionDateType(item) {
      const { address, province, city, district } = this.modifyForm
      if (!address || !province || !city || !district) {
        showTip('请先输入寄件地址', '', 2000)
        return
      }
      if (
        item.value === TYPE_ENUMS.REGULAR &&
        this.timeRangeList.length <= 0 &&
        ['902', 902].includes(this.statusCode)
      ) {
        showTip('当前地址暂不支持定时取服务，请选用当日取服务', '', 2000)
        return
      }
      if (item.value === TYPE_ENUMS.REGULAR && this.timeRangeList.length <= 0) {
        showTip('当前地址暂不支持定时取业务', '', 2000)
        return
      }
      this.schedulePickUpTimeRangeType = item.value
    },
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
    // 进入物品信息
    goObjectInfo() {
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=modifyModel&goodsInfo=${encodeURIComponent(
          JSON.stringify(this.goodsInfo)
        )}${this.downOrderType == 1 ? '&downOrderType=1' : ''}`
      })
    },
    // 获取详情
    async quertModelDetail() {
      try {
        const { status, result } = await generateSendingCodeByTemplateApi({ encryptId: this.encryptId })
        if (status) {
          console.log('result', result)
          this.modifyForm.templateName = result?.templateName
          this.modifyForm.province = result?.sendProv
          this.modifyForm.city = result?.sendCity
          this.modifyForm.district = result?.sendCountry
          this.modifyForm.address = result?.sendAddress
          this.modifyForm.name = result?.sendName
          this.modifyForm.phone = result?.sendMobile
          this.downOrderType = result?.downOrderType
          this.pickupOptionDateType = result?.pickupOptionDateType
          this.schedulePickUpTimeRangeType = result?.schedulePickUpTimeRangeType
          this.$set(this.goodsInfo, 'weight', result.weight)
          this.$set(this.goodsInfo, 'goodsType', result.goodsTitle)
          this.$set(this.goodsInfo, 'packageCount', result.quantity)
          this.$set(this.goodsInfo, 'daishouMoney', result.collectionMoney)
          this.$set(this.goodsInfo, 'baojiaMoney', result.insureMoney)
          this.$set(this.goodsInfo, 'daofuMoney', result.topayMoney)

          if (result.creatorHeadAddress) {
            this.wxUser = {
              avatarUrl: result.creatorHeadAddress,
              nickName: result.creatorNickName
            }
          }
        }
        uni.hideLoading()
      } catch (error) {
        uni.hideLoading()
      }
    },
    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
      console.log('e', e)
      const goodsInfo = {}
      goodsInfo.weight = e.weight
      goodsInfo.goodsType = e.goodsType
      goodsInfo.packageCount = e.packageCount
      goodsInfo.daishouMoney = e.daishouMoney
      goodsInfo.baojiaMoney = e.baojiaMoney
      goodsInfo.daofuMoney = e.daofuMoney
      this.goodsInfo = goodsInfo
    },
    setNaviTitle() {
      const title = this.mode === 'edit' ? '编辑模板' : '新增模板'
      uni.setNavigationBarTitle({
        title
      })
    },
    getCurrentData() {
      const pages = getCurrentPages()
      const currPage = pages[pages.length - 1]
      if (currPage && currPage.data) {
        console.log(currPage.data)
        if (currPage.data.sendAddressMes?.province && currPage.data.setStatus) {
          const { name, phone, address, province, city, district } = currPage.data.sendAddressMes
          this.setStatus = currPage.data.setStatus
          this.setStatus = false
          this.$set(this.modifyForm, 'name', name)
          this.$set(this.modifyForm, 'phone', phone)
          this.$set(this.modifyForm, 'province', province)
          this.$set(this.modifyForm, 'city', city)
          this.$set(this.modifyForm, 'district', district)

          this.$set(this.modifyForm, 'address', address)
        }
      }
    },
    confirmRegion() {
      const region = this.$refs.regionRef.$data
      const province = region.provinceList[region.regionIndex[0]].text
      const city = region.cityList[region.regionIndex[1]].text
      const district = region.districtList[region.regionIndex[2]] ? region.districtList[region.regionIndex[2]].text : ''
      this.regionText = `${province}-${city}-${district}`
      this.$set(this.modifyForm, 'province', province)
      this.$set(this.modifyForm, 'city', city)
      this.$set(this.modifyForm, 'district', district)
      this.$refs.regionRef.hideRegion()
      this.validateRegion()
    },
    // 取消省市区选择
    cancelRegion() {
      setTimeout(() => {
        this.regionVisible = false
      }, 100)
    },
    // 切换模版名字
    taptemplateName(key) {
      this.$set(this.fouceObj, key, true)
    },
    tapInputName(key) {
      this.$set(this.fouceObj, key, true)
    },
    tapInputTel(key) {
      this.$set(this.fouceObj, key, true)
    },
    blurName() {
      console.log('this.modifyForm', this.modifyForm)
      this.validateName()
      setTimeout(() => {
        this.$set(this.fouceObj, 'templateName', false)
      }, 300)
    },
    blurName1() {
      console.log('this.modifyForm', this.modifyForm)
      this.validateName1()
      setTimeout(() => {
        this.$set(this.fouceObj, 'name', false)
      }, 100)
    },
    // 清空模版名
    cleartemplateName(key) {
      this.$set(this.modifyForm, key, null)
    },
    clearName(key) {
      this.$set(this.modifyForm, key, null)
    },
    clearPhone(key) {
      this.$set(this.modifyForm, key, null)
    },
    inputtemplateName(e) {
      console.log('val==>', e)
      let val = e
      val = filterSpace(filterEmoji(val))
      this.$set(this.modifyForm, 'templateName', val)
    },
    inputName(e) {
      let val = e.trim()
      val = filterSpace(filterEmoji(val))
      if (val && val.length > 50) {
        val = val.slice(0, 50)
      }
      this.$set(this.modifyForm, 'name', val)
    },
    validateName() {
      const { templateName } = this.modifyForm
      console.log('templateName', templateName)
      if (!templateName) {
        this.$set(this.errMsgObj, 'templateName', '请填写模板名称')
        return false
      }
      if (templateName?.length > 10) {
        this.$set(this.errMsgObj, 'templateName', '模板名称不能超过10个字')
        return false
      }
      this.$set(this.errMsgObj, 'templateName', null)
      return true
    },
    // 校验表单-姓名
    validateName1() {
      const { name } = this.modifyForm
      let errName
      if (!name) {
        errName = '请填写姓名'
      }
      if (name && name.length > 50) {
        errName = '姓名不能超过50个字'
      }
      this.$set(this.errMsgObj, 'errName', errName)
    },
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9-]/g, '')
      this.$set(this.modifyForm, 'phone', phoneStr)
      this.validateTel()
    }, 100),
    blurTel() {
      const tel = this.modifyForm.phone
      this.$nextTick(() => {
        this.$set(this.modifyForm, 'phone', filterSpaceAll(tel).replace(/[^0-9-]/g, ''))
        this.validateTel()
      })
      setTimeout(() => {
        this.$set(this.errMsgObj, 'isFocusTel', false)
      }, 100)
    },
    // 校验表单-电话
    validateTel() {
      const { phone } = this.modifyForm
      console.log('RegExp =====0', phone)
      let errTel
      const zes = `(${this.mobileRules})`
      console.log('RegExp =====1', zes)
      const reg = new RegExp(zes, 'gi')
      const credFlag = reg.exec(phone)
      // const reg = new RegExp(String.raw`${this.mobileRules}`, 'g')
      console.log('RegExp =====2', reg)
      console.log('RegExp =====3', credFlag)
      if (!phone) {
        errTel = '请填写手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
        return false
      }
      if (!isVirtualTelS(phone) && !credFlag) {
        errTel = '手机号格式有误'
        this.$set(this.errMsgObj, 'errTel', errTel)
        return false
      }
      this.$set(this.errMsgObj, 'errTel', null)

      return true
    },
    // 校验表单-省市区
    validateRegion() {
      const { province, city, district } = this.modifyForm
      let errRegion = null
      if (!province || !city || !district) {
        errRegion = '请选择省市区'
      } else {
        const validateRes = validateAddress(province, city, district)
        if (validateRes) {
          errRegion = `请选择正确的${validateRes}信息`
        }
      }
      if (errRegion) {
        this.$set(this.errMsgObj, 'errRegion', errRegion)
        return false
      }
      this.$set(this.errMsgObj, 'errRegion', null)
      return true
    },
    // 切换 地址 view / input
    tapInputAddress() {
      this.validateRegion()
    },
    inputAddress(e) {
      let val = e
      if (val && val.length > 50) {
        val = val.slice(0, 50)
      }
      val = filterSpace(filterEmoji(val))
      this.$set(this.modifyForm, 'address', val)
      this.validateDetailAddress()
    },
    blurAddress() {
      this.validateDetailAddress()
      this.$set(this.fouceObj, 'address', false)
    },
    // 校验表单-地址详情
    validateDetailAddress() {
      const { address } = this.modifyForm
      let errAddress = null
      if (!address) {
        errAddress = '请填写详细地址'
      } else if (!address || !address.match(/[\u2E80-\uFE4F]/g) || address.match(/[\u2E80-\uFE4F]/g).length < 4) {
        errAddress = '详细地址至少输入4个汉字'
      } else if (address && address.match(/[\u2E80-\uFE4F]/g).length > 50) {
        errAddress = '详细地址不能超过50位字符'
      }
      if (errAddress) {
        this.$set(this.errMsgObj, 'errAddress', errAddress)
        return false
      }
      this.$set(this.errMsgObj, 'errAddress', null)
      return true
    },
    showRegion() {
      this.$refs.regionRef.showRegion()
    },
    // 校验表单
    async validateForm() {
      const templateName = await this.validateName()
      // const address = await this.validateDetailAddress()
      // const proviceCity = await this.validateRegion()
      if (templateName) {
        return true
      }
      return false
    },
    getWxAddress() {
      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=11&address=${encodeURIComponent(
          JSON.stringify(this.modifyForm)
        )}`
      })
    },
    canSupportTwoHourOrder() {
      if (!this.modifyForm.province || !this.modifyForm.city || !this.modifyForm.district || !this.modifyForm.address)
        return
      const send = {
        name: this.modifyForm.name || '',
        phone: this.modifyForm.phone || '',
        address: this.modifyForm.address || '',
        province: this.modifyForm.province || '',
        city: this.modifyForm.city || '',
        district: this.modifyForm.district || ''
      }
      canSupportTwoHourOrderApi({
        receiveList: [],
        sender: send
      }).then(res => {
        this.statusCode = res.statusCode || 200
        if (res.status) {
          const result = res.result || {}
          this.timeRangeList = result.twoHourRangeList || []
          if (this.schedulePickUpTimeRangeType === 2 && this.timeRangeList.length <= 0) {
            this.schedulePickUpTimeRangeType = 1
          }
        } else {
          this.timeRangeList = []
          this.schedulePickUpTimeRangeType = 1
          if (res && !['902', 902].includes(res.statusCode)) {
            showTip(res.message || '网络异常，请稍后重试！', '', 2000)
          }
        }
      })
    },
    submitBtn: debounce(async function(e) {
      const flag = await this.validateForm()

      if (flag) {
        this.submit()
      }
    }, 300),
    validateZtoDiscount() {
      const { name, phone, templateName, address, province, city, district } = this.modifyForm

      if (!this.open) return false
      if (!name) {
        this.$set(this.errMsgObj, 'errName', '请填写姓名')
        return true
      }
      if (!phone) {
        this.$set(this.errMsgObj, 'errTel', '请填写手机号')
        return true
      }
      if (!province && !city && !district) {
        this.$set(this.errMsgObj, 'errRegion', '请填写省市区')
        return true
      }
      if (!address) {
        this.$set(this.errMsgObj, 'errAddress', '请填写详细地址')
        return true
      }
      const addressRule = this.validateDetailAddress()
      const telRule = this.validateTel()
      console.log(addressRule, '=========')

      return !addressRule || !telRule

      // return false
    },
    async submit() {
      const flagPhone = await this.validateTel()
      const flagZtoDiscount = this.validateZtoDiscount()
      if ((this.modifyForm.phone && !flagPhone) || flagZtoDiscount) {
        return
      }

      const { templateName, address, province, city, district, name, phone } = this.modifyForm
      const { weight, goodsType, packageCount, daishouMoney, baojiaMoney, daofuMoney } = this.goodsInfo
      const params = {
        templateName,
        sendProv: province,
        sendCity: city,
        sendCountry: district,
        sendAddress: address,
        topayMoney: this.downOrderType === 2 ? daofuMoney || null : null,
        insureMoney: this.downOrderType === 2 ? baojiaMoney || null : null,
        collectionMoney: this.downOrderType === 2 ? daishouMoney || null : null,
        weight,
        quantity: packageCount,
        goodsTitle: goodsType,
        creatorHeadAddress: this.wxUser.avatarUrl,
        creatorNickName: this.wxUser.nickName,
        sendName: name,
        sendMobile: phone,
        downOrderType: this.downOrderType ?? 2,
        pickupOptionDateType: this.downOrderType === 1 ? this.pickupOptionDateType : '',
        schedulePickUpTimeRangeType: this.downOrderType === 1 ? this.schedulePickUpTimeRangeType : ''
      }
      let api = createSendingCodeTemplateApi
      if (this.mode === 'edit') {
        api = updateSendingCodeApi
        params.encryptId = this.encryptId
        params.updateScene = 'edit'
      }
      console.log('params', params)
      try {
        const { status, message } = await api(params)
        if (status) {
          uni.showToast({
            title: '操作成功',
            icon: 'none'
          })
          uni.navigateBack()
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    }
  }
}
</script>

<style lang="scss" scoped>
@import './modifySendCodeModel.scss';

.container {
  height: auto;
  padding-bottom: 200rpx;
}
.tips {
  color: #eb2a33;
}
.alert {
  color: #eb2a33;
}
.item-type {
  height: 88rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  position: relative;
  border: 1rpx solid #d8e0e7;
  border-radius: 24rpx;
  margin-bottom: 18rpx;

  &.checked {
    border: 2rpx solid #006aff;
    background-color: #f4faff;

    .item-type-left,
    .item-type-info {
      color: #006aff;
    }
  }

  .item-type-left {
    color: #1f2835;
    font-size: 28rpx;
    font-weight: 600;
    margin-right: 40rpx;
    margin-left: 32rpx;
  }

  .item-type-info {
    color: #7f8a96;
    font-size: 28rpx;
  }

  .checked-icon {
    width: 50rpx;
    height: 42rpx;
    position: absolute;
    top: 0;
    right: 0;
  }
}
.item-type-title {
  color: #5c626c;
  font-size: 28rpx;
  margin-bottom: 26rpx;
}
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
.switchclass {
  zoom: 0.85;
}
</style>
<style lang="scss">
.adress {
  .form-item {
    border-bottom: 0 !important;
  }
}
.templateName {
  width: 100%;
  .form-item {
    border-bottom: 0 !important;
  }
  .item-wrap {
    width: 100%;
    .name-box {
      width: 100% !important;
      .ibox-cont {
        width: 100%;
      }
    }
  }
}
</style>
