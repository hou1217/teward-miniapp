<template>
  <!-- :class="isActivityWitch && mfaGrayV3 ? 'createwrappad' : ''" -->
  <view class="createwrap">
    <!-- <zto-year-activity-banner
      :pro="pageName"
      :isVisible="isActivityWitch"
      :mfaGrayV3="mfaGrayV3"
      @closed="closedBanner"
      @goLottery="goLottery"
    ></zto-year-activity-banner> -->
    <view class="typewraps">
      <view class="typetitle">
        <view class="typeinline"></view>
        <text>售后类型</text>
      </view>
      <view class="typelist">
        <text
          v-for="item in merchant_order_type"
          :key="item.id"
          :class="curOrderType === item.enumKey ? 'typeactive' : ''"
          @click="onChangeOrderType(item)"
          >{{ item.enumValue }}</text
        >
      </view>
    </view>
    <!-- 退回 -->
    <reback
      v-if="curOrderType === returnType.enumKey"
      ref="reback"
      :curType="curReturnType"
      :returnTypeList="returnTypeList"
      :commonData="commonData"
      @billCodeChange="billCodeChange"
      @upDateCommonData="upDateCommonData"
    ></reback>
    <!-- 催件、查重、签到未收到等 -->
    <press
      v-if="isShowPressAndsoon"
      ref="reback"
      :commonData="commonData"
      @billCodeChange="billCodeChange"
      @upDateCommonData="upDateCommonData"
    ></press>
    <!-- 修改地址和电话 -->
    <change-adress-or-phone
      v-if="curOrderType === editer.enumKey"
      ref="reback"
      :curType="curReturnType"
      :returnTypeList="returnTypeList"
      :commonData="commonData"
      @billCodeChange="billCodeChange"
      @upDateCommonData="upDateCommonData"
    ></change-adress-or-phone>
    <!-- 破损少件 -->
    <damaged-and-lost
      v-if="curOrderType === claim.enumKey"
      ref="reback"
      :grayForFastClaimValid="grayForFastClaimValid"
      :curType="curReturnType"
      :returnTypeList="returnTypeList"
      :commonData="commonData"
      :isDamagedAndLostFocus="isDamagedAndLostFocus"
      @damagedAndLostFocus="damagedAndLostFocus"
      @billCodeChange="billCodeChange"
      @upDateCommonData="upDateCommonData"
    ></damaged-and-lost>

    <view v-if="!isDamagedAndLostFocus" class="submitbtnwrap">
      <view class="submitbtn" @click="onSubmit">提交</view>
    </view>

    <zto-dialog
      ref="dialogValideType"
      :isShowTitle="false"
      :content="contentTips"
      :maskClick="true"
      :btnList="valideTypeBtnList"
      @cancel="valideTypeBtnConcel"
      @confirm="confirrmValideTypeBtn"
    >
    </zto-dialog>
    <zto-dialog
      ref="dialogAccountsType"
      :maskClick="true"
      :isShowTitle="false"
      :btnList="btnList"
      @confirms="valideTypeBtnConcels"
      @confirm="handleConfirmCopy"
    >
      <view slot="content" class="info">
        <view class="title-one">
          {{ contentTips }}
        </view>
        <view class="title-two">
          网址：vip.zto.com
          <image
            class="copy-info"
            src="https://fscdn.zto.com/fs41/M0A/09/58/CgRRbWW8hnuAUT1TAAAEdiEsao8746.png"
            @tap.stop="handleConfirmCopy"
          ></image>
        </view>
      </view>
    </zto-dialog>
    <intercept-modal
      :visible="interceptModalVisible"
      :price="price"
      @onClose="interceptModalVisible = false"
      @onConfirm="onInterModalConfirm"
    ></intercept-modal>
    <uni-popup ref="centerPopup" type="center">
      <view class="modal-content">
        <view class="modal-title">"优惠寄运费"余额不足</view>
        <view class="modal-message"
          >发起售后的运单包含“中通优惠寄”运单，需钱包“优惠寄运费”余额充足才可发起售后<br />当前余额<span
            style="color: red"
            >￥{{ freightMoney }}</span
          ></view
        >
        <view class="modal-buttons">
          <view class="modal-button cancel" @click="handleCancel">
            取消
          </view>
          <view class="modal-button confirm" @click="handleConfirm">
            立即充值
          </view>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import ChangeAdressOrPhone from './component/changeAdressOrPhone'
import DamagedAndLost from './component/damagedAndLost'
import Reback from './component/reback'
import Press from './component/press'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'
import { getPropertiesFromApollo } from '@/api/userInfo'
import { showTip, isMobileOrVirtual, isMobile, debounce, copyInfo } from '@/utils/util'
import {
  getMerchantEnumMapApi,
  createWorkOrderApi,
  checkMerchantBillCodeWithBillInfoApi,
  validPhoneApi,
  queryHeadquarterInterceptPriceApi
} from '@/utils/afterSaleApi'
import {
  returnType,
  reminder,
  editer,
  claim,
  check_goods_weight,
  verify_receipt_non_received,
  customer_receives_back_order,
  dispatch_drop_in,
  customer_other_send_site,
  editChildren,
  get_pick_up_code,
  holidayTimes
} from './orderTypeMap'
import interceptModal from '@/my/batchAfterSale/interceptModal.vue'

const app = getApp()
export default {
  name: 'createAfterSale',
  components: {
    ChangeAdressOrPhone,
    DamagedAndLost,
    Reback,
    Press,
    interceptModal
  },
  mixins: [yearActivitySwitch],
  data() {
    return {
      pageName: 'createAfterSale',
      curOrderType: undefined, // 默认退回
      merchant_order_type: [], // 售后类型
      returnTypeList: [], // 退回类型
      curReturnType: undefined, // 退回类型
      returnType,
      reminder,
      editer,
      claim,
      submitFlag: true,
      commonData: {
        billCode: undefined
      },
      isFirstLoad: true,
      isLogin: false,
      holidayTimes,
      isClaim_loss: false, // 判断是理赔-丢失
      tempValideBillCodeObj: {}, // 前置校验运单号信息对象
      valideTypeBtnList: [
        { text: '取消', event: 'cancel' },
        { text: '确认提交', event: 'confirm' }
      ],
      btnList: [
        { text: '确认提交', event: 'confirms' },
        { text: '去PC端设置', event: 'confirm' }
      ],
      contentTips: '',
      isDamagedAndLostFocus: false,
      grayForFastClaimValid: false,
      interceptModalVisible: false,
      confirmParams: {},
      price: 0,
      freightMoney: 0,
      grayForHeadquarterIntercept:
        app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForHeadquarterIntercept
    }
  },
  computed: {
    // 催件、查重、签到未收到、签收证明、派件上门、获取取件码
    isShowPressAndsoon() {
      return (
        [
          reminder.enumKey,
          check_goods_weight.enumKey,
          verify_receipt_non_received.enumKey,
          customer_receives_back_order.enumKey,
          dispatch_drop_in.enumKey,
          customer_other_send_site.enumKey,
          get_pick_up_code.enumKey
        ].includes(this.curOrderType) || !this.curOrderType
      )
    }
  },
  async onShow() {
    // 获取并不能理赔-丢失时间范围
    this.geOptions()
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin) {
      this.grayForFastClaimValid =
        app.globalData &&
        app.globalData.store &&
        app.globalData.store.getters &&
        app.globalData.store.getters.grayMap &&
        app.globalData.store.getters.grayMap.grayForFastClaimValid
      if (this.isFirstLoad) {
        await this.getActivityBase()
        this.isFirstLoad = false
      }
    }
  },
  async onLoad(options) {
    console.log('options===>', options)
    this.commonData.billCode = options?.billCode
    await this.needLoginWechat()
    await this.getMerchantEnumMap()

    if (options?.afterSale) {
      const curSale = this.merchant_order_type.find(ele => ele.enumKey === options.afterSale)
      if (curSale) this.onChangeOrderType(curSale)
    }
  },
  methods: {
    onSubmit() {
      const orderTypeParent = this.curOrderType
      const orderType = this.$refs.reback.curReturnType
      const { billCode } = this.$refs.reback.subForm
      if (!billCode) {
        uni.showToast({
          title: '请输入运单号',
          icon: 'none'
        })
        return
      }
      if (orderTypeParent === returnType.enumKey) {
        // 售后类型：退回操作
        this.submitReback()
      } else if (this.isShowPressAndsoon) {
        if (!this.curOrderType) {
          uni.showToast({
            title: '请选择售后类型',
            icon: 'none'
          })
          return
        }
        // 售后类型：催件、查重、签到未收到、签收证明、派件上门
        this.submitPress()
      } else if (orderTypeParent === claim.enumKey) {
        // 售后类型：损件
        if (this.grayForFastClaimValid && orderType === 'claim_loss') {
          this.onDebounceSubmit()
        } else {
          this.submitClaim()
        }
      } else if (orderTypeParent === editer.enumKey) {
        // 售后类型：修改地址和电话
        this.submitEditer()
      }
    },
    // 防抖
    onDebounceSubmit: debounce(function() {
      // 售后类型：损件
      this.submitClaim()
    }, 300),

    submitReback() {
      const orderTypeParent = this.curOrderType
      const orderType = this.$refs.reback.curReturnType
      const { billCode, description } = this.$refs.reback.subForm
      const params = {
        orderTypeParent,
        orderType,
        billCode,
        description: description || ''
      }
      if (this.grayForHeadquarterIntercept) {
        this.queryHeadquarterInterceptPrice(params)
        return
      }
      this.haddleSubmit(params)
    },
    submitPress() {
      const orderTypeParent = this.curOrderType
      const { billCode, description } = this.$refs.reback.subForm
      this.haddleSubmit({
        orderTypeParent,
        orderType: orderTypeParent,
        billCode,
        description: description || ''
      })
    },
    // 获取极速理赔是否可支持
    geOptions() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.fastClaimUnsupportDate'
      }).then(res => {
        if (res.status) {
          this.holidayTimes = JSON.parse(res.result) || []
        } else {
          this.holidayTimes = []
        }
      })
    },
    isInTimeRange(start, end) {
      if (!start || !end) {
        return false
      }
      const startTime = dayjs(start).valueOf()
      const sysTime = dayjs(end).valueOf()
      const currentDate = dayjs(new Date()).valueOf()
      return currentDate >= startTime && currentDate <= sysTime
    },
    // // 判断是否需要提示不支持技术理赔
    checkFastClaimUnsupportDate(type) {
      if (type !== 'claim_loss') {
        // 不是理赔的，不做处理
        return false
      }
      const foundData = this.holidayTimes.find(data => {
        const item = this.isInTimeRange(data.start, data.end)
        return item
      })
      if (!foundData) {
        return false
      }
      return foundData
    },
    async submitClaim() {
      const that = this
      const orderTypeParent = this.curOrderType
      const orderType = this.$refs.reback.curReturnType
      const { billCode, description, claimAmount } = this.$refs.reback.subForm
      if (orderTypeParent === 'claim' && orderType === 'claim_loss' && this.grayForFastClaimValid) {
        const params = {
          billCode,
          orderType: 'claim_loss'
        }
        const res = await this.checkMerchantBillCodeWithBillInfoTwo(params)
        if (!res.status) {
          that.showError(res)
          return
        }
      }
      if (!claimAmount) {
        uni.showToast({
          title: '请输入金额',
          icon: 'none'
        })
        return
      }
      const isCanSubmit = await this.claimAmountChange(claimAmount)
      console.log('isCanSubmit', isCanSubmit)
      // 表单不符合条件拦截提示
      if (!isCanSubmit) return
      // if (this.grayForFastClaimValid && orderType === 'claim_loss' && !this.tempValideBillCodeObj.status) {
      //   console.log('----456:', this.tempValideBillCodeObj)
      //   // 不能理赔的输入单号时就要校验弹窗 拦截提交
      //   showTip(this.tempValideBillCodeObj.message || '网络异常，请稍后重试')
      //   return
      // }
      console.log('----this.tempValideBillCodeObj:', this.tempValideBillCodeObj)
      if (
        this.grayForFastClaimValid &&
        orderType === 'claim_loss' &&
        this.tempValideBillCodeObj &&
        this.tempValideBillCodeObj.result &&
        this.tempValideBillCodeObj.result.fastClaimMessage
      ) {
        // 弹窗类：需要给到用户二次弹窗确认（不能发起极速理赔，但可继续发起普通理赔）
        this.contentTips = this.tempValideBillCodeObj.result.fastClaimMessage.messageDesc
        if (this.tempValideBillCodeObj.result.fastClaimMessage.messageCode === 'set_collection_account') {
          this.$refs.dialogAccountsType.open()
        } else {
          this.$refs.dialogValideType.open()
        }

        return
      }

      // 理赔丢失
      const flag = this.checkFastClaimUnsupportDate(orderType)
      if (!flag) {
        that.haddleSubmit({
          orderTypeParent,
          orderType,
          billCode,
          description: description || '',
          claimAmount
        })
      } else {
        uni.showModal({
          content: flag.message || '不能享有极速理赔,是否继续提交？',
          cancelText: '取消',
          confirmText: '确认提交',
          cancelColor: '#999',
          confirmColor: '#006aff',
          success(res) {
            if (res.confirm) {
              that.haddleSubmit({
                orderTypeParent,
                orderType,
                billCode,
                description: description || '',
                claimAmount
              })
            }
          }
        })
      }
    },
    submitEditer() {
      const orderTypeParent = this.curOrderType
      const orderType = this.$refs.reback.curReturnType
      const {
        billCode,
        description,
        newReceiverProvince,
        newReceiverCity,
        newReceiverCounty,
        newReceiverAddress,
        newReceiverName,
        newReceiverPhone
      } = this.$refs.reback.subForm

      if (editChildren.edit_delivery_address.enumKey === orderType) {
        if (!newReceiverProvince || !newReceiverCounty || !newReceiverCounty) {
          uni.showToast({
            title: '请选择省市区',
            icon: 'none'
          })
          return
        }
        if (!newReceiverAddress) {
          uni.showToast({
            title: '请输入地址',
            icon: 'none'
          })
          return
        }
      } else if (!newReceiverPhone) {
        uni.showToast({
          title: '请输入新的收件人手机号',
          icon: 'none'
        })
        return
      }
      if (newReceiverPhone && !newReceiverPhone.includes('****') && !isMobileOrVirtual(newReceiverPhone)) {
        uni.showToast({
          title: '手机号格式不正确',
          icon: 'none'
        })
        return
      }
      const func = () => {
        let params = {
          orderTypeParent,
          orderType,
          billCode,
          description: description || '',
          newReceiverName,
          newReceiverPhone
        }
        // 修改类型为改地址，需要将省市区带给后端
        if (orderType === editChildren.edit_delivery_address.enumKey) {
          params = { ...params, newReceiverProvince, newReceiverCity, newReceiverCounty, newReceiverAddress }
        }
        this.haddleSubmit(params)
      }
      if (isMobile(newReceiverPhone)) {
        // 如果是手机号, 需要调用后台接口判断是否为虚拟号
        uni.showLoading({
          title: '处理中...',
          mask: true
        })
        validPhoneApi({ phone: newReceiverPhone })
          .then(res => {
            uni.hideLoading()
            if (res.status) {
              func()
            } else {
              uni.showToast({
                title: res.message || '手机号验证失败',
                icon: 'none'
              })
            }
          })
          .catch(err => {
            uni.hideLoading()
          })
      } else {
        func()
      }
    },
    async queryHeadquarterInterceptPrice(params) {
      try {
        uni.showLoading({
          title: '处理中...',
          mask: true
        })
        const { result } = await queryHeadquarterInterceptPriceApi({ billCodeList: [params.billCode] })
        uni.hideLoading()
        const price = result?.priceList[0]?.price
        if (price) {
          this.interceptModalVisible = true
          this.price = Number(price)
          this.freightMoney = Number(result.freightMoney)
          this.confirmParams = params
        } else {
          this.haddleSubmit(params)
        }
      } catch (e) {
        uni.hideLoading()
      }
    },
    async haddleSubmit(params) {
      if (!this.submitFlag) {
        return
      }
      this.submitFlag = false
      uni.showLoading({
        title: '处理中...',
        mask: true
      })
      try {
        const { status, message, statusCode, result } = await createWorkOrderApi(params)
        this.submitFlag = true
        uni.hideLoading()
        if (status) {
          uni.showToast({
            title: '发起成功',
            icon: 'none'
          })
          this.$refs.reback.init()
          this.commonData = {
            billCode: ''
          }
          setTimeout(() => {
            uni.navigateTo({
              url: `/my/afterSalesList/index`
            })
          }, 300)
        } else if (statusCode === 502) {
          uni.showModal({
            title: '当前运单对应的电子面单号暂未绑定，请绑定后重试',
            cancelText: '取消',
            confirmText: '去绑单',
            success: res => {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesPackage/center/page/eFace/eFace?companyId=${result}`
                })
              } else {
                console.log('用户取消了绑单')
              }
            }
          })
        } else if (statusCode === 5022) {
          uni.showModal({
            title: message,
            cancelText: '取消',
            confirmText: '去申请',
            success: res => {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesPackage/staffList/staffList?fromPage=BATCH_SALE`
                })
              } else {
                console.log('用户取消了申请')
              }
            }
          })
        } else {
          uni.showToast({
            title: message,
            icon: 'none',
            duration: 3000
          })
        }
      } catch (error) {
        uni.hideLoading()
        this.submitFlag = true
      }
    },

    // 查询面单号by运单号
    checkMerchantBillCodeWithBillInfo(params) {
      return new Promise((resolve, reject) => {
        checkMerchantBillCodeWithBillInfoApi(params)
          .then(res => {
            this.tempValideBillCodeObj = res
            if (res.status) {
              resolve(res)
              return
            }
            console.log('----567:', res)
            reject(res)
          })
          .catch(err => {
            this.tempValideBillCodeObj = err
            reject(err)
          })
      })
    },
    checkMerchantBillCodeWithBillInfoTwo(params) {
      return new Promise((resolve, reject) => {
        checkMerchantBillCodeWithBillInfoApi(params)
          .then(res => {
            this.tempValideBillCodeObj = res
            if (res.status) {
              resolve(res)
              return
            }
            console.log('----5678:', res)
            resolve(res)
          })
          .catch(err => {
            this.tempValideBillCodeObj = err
            resolve(err)
          })
      })
    },
    // 选择售后类型
    onChangeOrderType(item) {
      const { enumKey, children } = item
      this.curOrderType = enumKey
      this.returnTypeList = children || []
      if (this.returnTypeList?.length > 0) {
        this.curReturnType = this.returnTypeList[0].enumKey
      }
      // 切换售后类型时，如果有运单号，需要再次校验运单到信息是否绑单，回退类型时需要额外增加网点的查询
      if (this.commonData?.billCode) {
        if (enumKey !== returnType.enumKey) {
          this.billCodeChange({ billCode: this.commonData.billCode })
        }
      }
    },
    // 获取所有售后分类
    async getMerchantEnumMap() {
      try {
        const { status, message, result } = await getMerchantEnumMapApi({})
        if (status) {
          this.merchant_order_type = result?.merchant_order_type || []
          this.returnTypeList = result?.merchant_order_type[0]?.children || []
        } else {
          uni.showToast({
            title: message,
            icon: 'none'
          })
        }
      } catch (error) {}
    },
    damagedAndLostFocus() {
      this.$nextTick(() => {
        this.isDamagedAndLostFocus = true
      })
    },
    async billCodeChange(data) {
      console.log('datat====>', data)
      const that = this
      const params = {
        billCode: data.billCode
      }
      let isClaim_loss = false
      const orderTypeParent = that.curOrderType
      const orderType = that.$refs.reback?.curReturnType
      if (orderTypeParent === 'claim' && orderType === 'claim_loss') {
        params.orderType = 'claim_loss'
        isClaim_loss = true
        that.isClaim_loss = isClaim_loss
      } else {
        that.isClaim_loss = false
      }
      try {
        uni.showLoading()
        await that.checkMerchantBillCodeWithBillInfo(params)
        uni.hideLoading()
        that.$nextTick(() => {
          that.isDamagedAndLostFocus = false
        })
      } catch (error) {
        console.log('345====>', error)
        uni.hideLoading()
        that.$nextTick(() => {
          that.isDamagedAndLostFocus = false
        })
        that.showError(error)
      }
    },
    showError(error) {
      if (error.statusCode === 502) {
        uni.showModal({
          title: '当前运单对应的电子面单号暂未绑定，请绑定后重试',
          cancelText: '取消',
          confirmText: '去绑单',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/center/page/eFace/eFace?companyId=${error.result?.elecId}`
              })
            } else {
              console.log('用户取消了绑单')
            }
          }
        })
      } else if (error.statusCode === 5022) {
        uni.showModal({
          title: message,
          cancelText: '取消',
          confirmText: '去申请',
          success: res => {
            if (res.confirm) {
              uni.navigateTo({
                url: `/pagesPackage/staffList/staffList?fromPage=BATCH_SALE`
              })
            } else {
              console.log('用户取消了申请')
            }
          }
        })
      } else {
        showTip(error?.message || '网络异常，请稍后重试')
      }
    },
    claimAmountChange(claimAmount) {
      // 数字校验
      const isNum = /^\d+(\.\d+)?$/
      if (!isNum.test(claimAmount)) {
        uni.showToast({
          title: '请输入数字',
          icon: 'none'
        })
        return false
      }
      if (Number(claimAmount) > 500000 || Number(claimAmount) <= 0) {
        uni.showToast({
          title: '物品价值必须0-500000元范围内',
          icon: 'none'
        })
        return false
      }
      // 小数数值支持小数点后2位
      const reg = /^\d+\.\d{0,2}$/
      if (claimAmount.indexOf('.') !== -1) {
        if (!reg.test(claimAmount)) {
          uni.showToast({
            title: '支持小数点后2位',
            icon: 'none'
          })
          return false
        }
      }
      return true
    },
    // 微信 - 登录判断方法
    async needLoginWechat() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return false
    },
    upDateCommonData(data) {
      this.commonData = { ...this.commonData, ...data }
    },
    closedBanner() {
      this.$nextTick(() => {
        this.isActivityWitch = !this.isActivityWitch
      })
    },
    goLottery() {
      if (!this.isLogin) return
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (
        lastPage &&
        (lastPage.route === 'pagesActivity/yearActivity/index' ||
          (lastPage.$page && lastPage.$page.fullPath === '/pagesActivity/yearActivity/index'))
      ) {
        uni.navigateBack({
          delta: 1
        })
        return
      }
      uni.navigateTo({
        url: `${this.$urls.YEARACTIVITY}?source=2`
      })
    },
    valideTypeBtnConcel() {
      this.$refs.dialogValideType.close()
      this.$refs.dialogAccountsType.close()
    },
    valideTypeBtnConcels() {
      this.$refs.dialogValideType.close()
      this.$refs.dialogAccountsType.close()
      this.confirrmValideTypeBtn()
    },
    confirrmValideTypeBtn() {
      const that = this
      const orderTypeParent = this.curOrderType
      const orderType = this.$refs.reback.curReturnType
      const { billCode, description, claimAmount } = this.$refs.reback.subForm
      that.haddleSubmit({
        orderTypeParent,
        orderType,
        billCode,
        description: description || '',
        claimAmount
      })
    },
    handleConfirmCopy() {
      copyInfo('https://vip.zto.com').then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    onInterModalConfirm() {
      this.interceptModalVisible = false
      if (this.price > this.freightMoney) {
        this.$refs.centerPopup.open()
      } else {
        this.haddleSubmit(this.confirmParams)
      }
    },
    handleCancel() {
      this.$refs.centerPopup.close()
    },
    handleConfirm() {
      this.$refs.centerPopup.close()
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index'
      })
    }
  }
}
</script>

<style lang="scss">
.placeHolderclass {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 28rpx;
  color: #8b93a4;
  text-align: left;
}
.createwrap {
  width: 100%;
  height: 100%;
  padding: 20rpx;
  padding-bottom: 200rpx;
  box-sizing: border-box;
  &.createwrappad {
    padding-top: 135rpx;
  }
  .typewraps {
    width: 100%;
    border-radius: 24rpx;
    background: #ffffff;
    padding: 24rpx 0;
    margin-bottom: 20rpx;
    .typetitle {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      width: 100%;
      .typeinline {
        width: 8rpx;
        height: 32rpx;
        background: #006aff;
        margin-right: 20rpx;
      }
      text {
        font-size: 28rpx;
        line-height: 40rpx;
        color: #232b3a;
        font-weight: bold;
      }
    }
    .typelist {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-items: center;
      width: 100%;
      margin-top: 24rpx;
      text {
        display: inline-block;
        width: auto;
        min-width: 200rpx;
        padding: 0 20rpx;
        line-height: 64rpx;
        height: 64rpx;
        border-radius: 32rpx;
        text-align: center;
        background: #f2f3f5;
        font-size: 26rpx;
        color: #232b3a;
        margin-top: 28rpx;
        margin-left: 28rpx;
        box-sizing: border-box;
        &:nth-child(3n) {
          margin-right: 0;
        }
        &:nth-child(1) {
          margin-top: 0;
        }
        &:nth-child(2) {
          margin-top: 0;
        }
        &:nth-child(3) {
          margin-top: 0;
        }
      }
      .typeactive {
        background: #e6f0ff;
        color: #006aff;
      }
    }
  }
  .submitbtnwrap {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 180rpx;
    padding-top: 20rpx;
    background: #ffffff;
    box-sizing: border-box;
    z-index: 10;
    .submitbtn {
      width: 600rpx;
      height: 88rpx;
      border-radius: 44rpx;
      line-height: 88rpx;
      text-align: center;
      margin: 0 auto;
      font-size: 32rpx;
      background: #006aff;
      color: #ffffff;
    }
    .cannotSubmit {
      background: #99c3ff;
    }
  }
}
.info {
  .title-one,
  .title-two {
    font-size: 30rpx;
    color: #1f2835;
    line-height: 40rpx;
    text-align: center;
  }
  .title-one {
    margin-top: 30rpx;
  }
  .title-two {
    margin-bottom: 40rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    .copy-info {
      width: 28rpx;
      height: 28rpx;
      margin-left: 12rpx;
    }
  }
}
.modal-content {
  max-width: 300px;
  background-color: #fff;
  border-radius: 12px;
  overflow: hidden;
}
.modal-title {
  padding: 16px;
  font-size: 32rpx;
  font-weight: bold;
  text-align: center;
}
.modal-message {
  padding: 0 18rpx 40rpx 18rpx;
  font-size: 28rpx;
  color: #666;
  text-align: center;
}
.modal-buttons {
  display: flex;
  border-top: 1px solid #eee;
}
.modal-button {
  flex: 1;
  padding: 14px 0;
  text-align: center;
  font-size: 16px;
  cursor: pointer;
}
.cancel {
  color: #333;
  border-right: 1px solid #eee;
}
.confirm {
  color: #007aff;
}
</style>
