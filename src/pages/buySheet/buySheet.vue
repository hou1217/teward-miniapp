<template>
  <view class="sheet">
    <view class="sheet-form">
      <view class="sheet-type">
        <view class="type-title">充值方式</view>
        <view class="type-list">
          <view class="type-item" :class="{ checked: sheetType === 'account' }" @tap="sheetTypeCheck('account')"
            >面单账号</view
          >
          <view class="type-item" :class="{ checked: sheetType === 'mobile' }" @tap="sheetTypeCheck('mobile')"
            >手机号</view
          >
        </view>
      </view>
      <view class="sheet-form-list">
        <view v-if="sheetType === 'account'" class="sheet-form-item">
          <view class="sheet-type" @tap="toQuerySite">
            <view class="type-title">合作网点</view>
            <view class="type-value flex-c" :class="{ gray: !siteCheckedAccount.siteCode }">
              <view class="type-value-txt">{{
                siteCheckedAccount.siteCode ? siteCheckedAccount.siteName : '请选择合作网点'
              }}</view>
              <view v-if="siteCheckedAccount.siteCode" class="shan" @tap.stop="clearSite">
                <image
                  class="clear-img"
                  src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
                  mode="aspectFit"
                />
              </view>
              <image
                class="arrow"
                src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
              ></image>
            </view>
          </view>
          <view class="sheet-type" @tap="toQuerySheet">
            <view class="type-title">面单账号</view>
            <view class="type-value flex-c" :class="{ gray: !sheetCheckedAccount.eleNo }">
              <view class="type-value-txt facesheettext">{{
                sheetCheckedAccount.eleNo
                  ? `${sheetCheckedAccount.shopName || ''}${
                      sheetCheckedAccount.shopName ? '-' : ''
                    }${sheetCheckedAccount.desc || ''}${
                      sheetCheckedAccount.desc ? '-' : ''
                    }${sheetCheckedAccount.eleNo || ''}`
                  : '请选择面单账号'
              }}</view>
              <view v-if="sheetCheckedAccount.eleNo" class="shan" @tap.stop="clearEleNo">
                <image
                  class="clear-img"
                  src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
                  mode="aspectFit"
                />
              </view>
              <image
                class="arrow"
                src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
              ></image>
            </view>
          </view>
        </view>
        <view v-if="sheetType === 'mobile'" class="sheet-form-item">
          <view class="sheet-type">
            <view class="type-title">手机号</view>
            <input
              v-model="phone"
              class="mobile-text"
              type="number"
              placeholder="请输入手机号"
              placeholder-class="placeholderClass"
              @focus="shopNotClick = true"
              @blur="checkPhone"
            />
          </view>
          <view
            class="sheet-type"
            :class="[{ disable: !realMobile }, { notclick: shopNotClick }]"
            @tap="showSheetPopup"
          >
            <view class="type-title">面单账号</view>
            <view class="type-value flex-c" :class="{ gray: !sheetCheckedByMobile.eleNo }">
              <view class="type-value-txt facesheettext">
                {{
                  !realMobile
                    ? '请先填写手机号'
                    : sheetCheckedByMobile.eleNo
                    ? `${sheetCheckedByMobile.shopName || ''}-${sheetCheckedByMobile.desc ||
                        ''}-${sheetCheckedByMobile.eleNo || ''}-${sheetCheckedByMobile.siteName || '123'}`
                    : '请选择面单账号'
                }}
              </view>
              <image
                class="arrow"
                src="https://fscdn.zto.com/fs21/M00/9D/A8/CgRRhWQO5n2AQI6qAAACZt_HDYE595.png"
              ></image>
            </view>
          </view>
        </view>
      </view>
      <!-- 面单报价 -->
      <view class="sheet-type">
        <view class="type-title">面单单价</view>
        <view
          v-if="!isSettlementMode"
          class="type-value"
          :class="{ gray: sheetType === 'account' ? !payPriceSite.unitPrice : !payPriceMobile.unitPrice }"
          >{{ (sheetType === 'account' ? payPriceSite.unitPrice : payPriceMobile.unitPrice) || '暂无单价'
          }}{{ (sheetType === 'account' ? payPriceSite.unitPrice : payPriceMobile.unitPrice) ? '元' : '' }}
          {{ (sheetType === 'account' ? payPriceSite.unitPrice : payPriceMobile.unitPrice) ? '(现结)' : '' }}</view
        >
        <view v-if="isSettlementMode" class="type-value">线下结算</view>
      </view>
      <view v-if="contractSubject" class="sheet-type">
        <view class="type-title">合同主体</view>
        <view class="type-value">{{ contractSubject }}</view>
      </view>
      <view
        class="sheet-type last linefeed"
        :class="{
          notclick:
            (sheetType === 'account'
              ? (payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
                  !payPriceSite.unitPrice &&
                  payPriceSite.unitPrice !== 0) ||
                (payPriceSite.settlementMode === PAY_TYPE.SPOT && !payPriceSite.unitPrice)
              : (payPriceMobile.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
                  !payPriceMobile.unitPrice &&
                  payPriceMobile.unitPrice !== 0) ||
                (payPriceMobile.settlementMode === PAY_TYPE.SPOT && !payPriceMobile.unitPrice)) &&
            (sheetType === 'account' ? !sheetCheckedAccount.eleNo : !sheetCheckedByMobile.eleNo)
        }"
      >
        <view class="type-title">充值数量</view>
        <view class="num-list">
          <view
            v-for="(item, index) in numList"
            :key="index"
            class="num-item"
            :class="{ checked: numChecked === item }"
            @tap="checkNum(item)"
            >{{ item }}单
          </view>
          <view class="num-input-box">
            <input
              v-model="numText"
              type="number"
              class="num-input"
              placeholder="请输入充值数量"
              @blur="changeNum"
              @input="clearNotNum"
            />
            <view class="num-unit">单</view>
          </view>
        </view>
      </view>
    </view>
    <view class="sheet-paytype">
      <view class="paytype-title">支付方式</view>
      <view v-if="isSettlementMode" class="paytype-box">
        <view class="paytype-icon settlementMode"></view>
        <view class="paytype-name">线下结算</view>
        <view class="paytype-icon select" :class="{ radio: true }"></view>
      </view>
      <block v-if="!isSettlementMode">
        <view class="paytype-box">
          <view
            class="paytype-icon"
            :class="[{ weixin: platfrom === 'weixin' }, { alipay: platfrom === 'alipay' }]"
          ></view>
          <view class="paytype-name">{{ platfrom === 'weixin' ? '微信支付' : '支付宝' }}</view>
          <view v-if="platfrom === 'alipay'" class="paytype-hint">推荐</view>
          <view class="paytype-icon select" :class="{ radio: payTyper === 1 }" @click="onChangePayType(1)"></view>
        </view>
        <view v-if="platfrom === 'weixin' && showWallet" class="paytype-box">
          <view class="paytype-icon wallet"></view>
          <view class="paytype-name">钱包支付（余额：{{ walletObj.totalMoney }}）</view>
          <view v-if="reduceMoney" class="paytype-name nomoney">余额不足</view>
          <view class="paytype-icon select" :class="{ radio: payTyper === 2 }" @click="onChangePayType(2)"></view>
        </view>

        <view class="paytype-more">更多支付方式接入中...</view>
      </block>
    </view>
    <view class="pay-history" @tap="toBuySheetHistory">充值记录</view>
    <view class="pay-agreement" @tap="agreementChecked = !agreementChecked">
      <view class="agreement-icon" :class="{ checked: agreementChecked }"></view>
      <view class="agreement-text">
        我已阅读并同意
        <view class="agreement-title" @tap.stop="agreementOpen">《购买协议》</view>
      </view>
    </view>
    <view class="sheet-footer">
      <view class="sheet-amount" @tap="checkPrice">
        应付金额：
        <view class="amount-text">{{ !isSettlementMode ? sheetAmount.totalFee : '' || '-' }}</view>
        <view v-if="!isSettlementMode" class="amount-icon" :class="{ open: pricePopupSwitch }"></view>
      </view>
      <view class="sheet-submit" @tap="onPay">立即充值</view>
    </view>
    <!-- 登录提示 -->
    <login-hint :loginStauts="loginStauts"></login-hint>
    <!-- 购买协议 -->
    <agreement
      ref="agreement"
      @agreeAgreement="
        () => {
          agreementChecked = true
        }
      "
    ></agreement>
    <!-- 手机查面单号 - 选择弹窗 -->
    <sheet-list-by-mobile
      ref="sheetListPopup"
      :sheetList="sheetListByMobile"
      :pageIndex="pageIndex"
      :pageSize="pageSize"
      :pageTotal="pageTotal"
      :notMore="notMore"
      :sheetListByMobileFirstLoad="sheetListByMobileFirstLoad"
      @searchSheetNext="searchSheetNext"
      @checkPhone="checkPhone"
      @updateContractSubject="updateContractSubject"
      @clearNumAndPrice="clearNumAndPrice"
    ></sheet-list-by-mobile>
    <!-- 费用明细弹窗 -->
    <price
      ref="pricePopup"
      :sheetAmount="sheetAmount"
      @pricePopupClose="
        () => {
          pricePopupSwitch = false
        }
      "
    ></price>
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      type="mobile"
      :item="item"
      @success="phoneCheckSuccess"
    ></mobile-verification>
    <!-- 月结立即充值二次确认弹窗 -->
    <settlementModeConfirm
      ref="settlementModeConfirm"
      :btnList="btnList"
      :numChecked="numChecked"
      @concel="concelSettlement"
      @confirm="confirmSettlement"
    ></settlementModeConfirm>
  </view>
</template>

<script>
import { SceneWallet } from 'ep-open-tool-mini'
import { mapState, mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { PAY_TYPE } from '@/constants/constants'
import { isMobile, debounce } from '../../utils/util'
import price from './components/price/price'
import loginHint from './components/loginHint'
import agreement from './components/agreement'
import sheetListByMobile from './components/sheetListByMobile'
import mobileVerification from './components/mobileVerification'
import settlementModeConfirm from './components/settlementModeConfirm/settlementModeConfirm'
import { showTip } from '@/utils/util'
import {
  wxLogin,
  getPayFee,
  phoneAuth,
  querySheetByMobile,
  getAlipayWallet,
  createRechargeAppOrder,
  toAppPay,
  getPropertiesFromApollo,
  getDefaultElectronicAccountRechargeScene,
  walletRegisterQueryApi,
  electronicRechargeOrderDetailApi
} from '../../utils/service'
// 配置信息
const app = getApp()
export default {
  components: {
    agreement,
    sheetListByMobile,
    price,
    loginHint,
    mobileVerification,
    settlementModeConfirm
  },
  data() {
    return {
      contractSubject: '',
      platfrom: getPlatform(),
      PAY_TYPE,
      item: null, // 用于做手机号验证
      phone: '', // 输入的手机号
      loginStauts: false, // 是否登录
      sheetType: 'account', // 充值方式
      realMobile: '', // 已认证的手机号
      agreementChecked: false, // 协议状态
      pricePopupSwitch: false, // 金额详情弹窗开关状态
      numList: [20, 500, 1000, 5000], // 充值单位
      numChecked: null, // 选中的充值单位
      numText: '', // 输入的充值单位
      sheetAmount: null, // 应付金额
      firstClickMobile: true, // 是否首次点击手机号tab
      sheetListByMobile: [], // 面单列表 - 手机号查单
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 50, // 每页数据量
      notMore: false, // 没有更多数据
      paySwitch: true, // 支付防抖开关
      shopNotClick: false, // 店铺选项不可点击状态
      payTyper: 1, // 支付方式 1是微信/支付宝，2是钱包
      walletObj: {},
      showWallet: false,
      from: '',
      isFirstLoad: true,
      orderNo: undefined,
      authCode: '',
      btnList: [
        {
          name: '取消',
          event: 'concel'
        },
        {
          name: '确认',
          event: 'confirm',
          active: true
        }
      ],
      options: {},
      rechargeScene: '' // 二维码或短链进来充值
    }
  },
  computed: {
    ...mapState({
      siteCheckedAccount: state => state.buySheet.siteCheckedAccount, // 选中的合作网点
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount, // 选中的电子面单 - 合作网点查询
      sheetCheckedByMobile: state => state.buySheet.sheetCheckedByMobile, // 选中的电子面单 - 手机号查询
      payPriceSite: state => state.buySheet.payPriceSite, // 面单单价 - 合作网点查询
      payPriceMobile: state => state.buySheet.payPriceMobile // 面单单价 - 手机号查询
    }),
    reduceMoney() {
      const totalFee = this.sheetAmount && this.sheetAmount.totalFee ? this.sheetAmount.totalFee : 0
      const totalMoney = this.walletObj && this.walletObj.totalMoney ? this.walletObj.totalMoney : 0
      const amount = Number(totalFee)
      const walletMoney = Number(totalMoney)
      return walletMoney < amount && this.payTyper === 2
    },
    // 判断是月结支付方式
    isSettlementMode() {
      const { sheetType, payPriceSite, payPriceMobile } = this
      let payPrice
      if (sheetType === 'account') {
        payPrice = payPriceSite
      } else if (sheetType === 'mobile') {
        payPrice = payPriceMobile
      }
      const flag = payPrice && payPrice.settlementMode === PAY_TYPE.OFFLINEMONTHLY
      // console.log('-----flag', flag)
      return flag
    }
  },
  onLoad(options) {
    console.log('options', options)
    this.from = options.from || 'center'
    app.globalData.zcatTrack('我的-面单充值', '面单充值')
    app.globalData.zcatTrack('电子面单列表页-充值', '充值按钮')
    this.options = options
    if (options?.customer) {
      app.globalData.zcatTrack('扫码-面单充值页', this.platfrom, options.customer)
      this.rechargeScene = options?.rechargeScene || ''
    }
  },
  async onShow() {
    app.globalData.zcatTrack('面单充值下单页', '下单页')
    // 判断是否登录
    await this.needLogin()
    if (this.loginStauts) {
      if (this.from === 'center' && this.isFirstLoad) {
        this.getDefaultHistory()
      } else {
        const payPrice = this.getPayPrice()
        this.contractSubject = payPrice.contractSubject
      }
      this.walletRegisterQuery()
      this.getNumList()
      if (this.orderNo) {
        this.queryDetail()
      }
      this.paySwitch = true

      this.isFirstLoad = false
    }
  },
  onUnload() {
    this.clearPageData()
    this.orderNo = undefined
    this.rechargeScene = ''
  },
  onShareAppMessage() {},
  methods: {
    ...mapMutations([
      'SET_SITE_CHECKED_ACCOUNT',
      'SET_SHEET_CHECKED_ACCOUNT',
      'SET_SHEET_CHECKED_BY_MOBILE',
      'SET_PAY_PRICE_SITE',
      'SET_PAY_PRICE_MOBILE'
    ]),
    async getDefaultHistory() {
      const res = await getDefaultElectronicAccountRechargeScene({})
      if (res && res.status && res.result) {
        const result = res.result
        const objSite = {
          siteCode: result.siteCode,
          siteName: result.siteName
        }
        this.contractSubject = result.contractSubject
        const objEleNo = {
          shopName: result.shopName,
          desc: result.desc,
          eleNo: result.electronicAccount,
          siteCode: result.siteCode,
          siteName: result.siteName
        }
        const priceObj = {
          unitPrice: result.unitPrice,
          maxBuyCount: result.maxBuyCount,
          minBuyCount: result.minBuyCount,
          settlementMode: result.settlementMode,
          contractSubject: result.contractSubject
        }
        // 储存选中网点
        this.SET_SITE_CHECKED_ACCOUNT(objSite)
        // 储存选中面单
        this.SET_SHEET_CHECKED_ACCOUNT(objEleNo)
        this.SET_PAY_PRICE_SITE(priceObj)
        console.log(this.getPayPrice())
      }
    },
    onChangePayType(type = 1) {
      this.payTyper = type
      this.getAmount()
    },
    // 钱包开通查询
    walletRegisterQuery() {
      walletRegisterQueryApi({})
        .then(res => {
          if (res && res.status) {
            const result = res.result && Array.isArray(res.result) ? res.result : []
            if (result.length === 0) {
              result.push({
                totalMoney: 0,
                walletNo: null
              })
            }
            const walletObj = result[0]
            if (!walletObj.totalMoney) {
              walletObj.totalMoney = 0
            }
            this.walletObj = walletObj
            this.showWallet = true
          } else {
            this.walletObj = {}
            this.showWallet = false
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(err => {
          this.walletObj = {}
          this.showWallet = false
        })
    },
    getNumList() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.electronicRechargeQuantityOption'
      }).then(res => {
        if (res.status) {
          const numList = []
          const list = JSON.parse(res.result)
          for (let i = 0; i < list.length; i++) {
            numList.push(list[i].value)
          }
          this.numList = numList
        }
      })
    },
    clearNotNum(e) {
      const numText = e.detail.value
      this.$nextTick(() => {
        this.numText = numText.replace(/[^0-9]/gi, '')
      })
    },
    // 充值方式切换
    sheetTypeCheck(type) {
      // 查询方式切换时，清空重置数量及应付金额
      if (this.sheetType !== type) {
        this.clearNumAndPrice()
      }
      // 首次点击手机号方式 - 自动带入登录手机号并查询面单
      if (type === 'mobile' && this.firstClickMobile) {
        if (app.globalData.store.getters.mobile) {
          this.firstClickMobile = false
          this.phone = app.globalData.store.getters.mobile
          this.realMobile = app.globalData.store.getters.mobile
          this.searchSheetByMobile()
        }
      }
      this.sheetType = type
      console.log('sheetType', this.sheetType)
      const payPrice = this.getPayPrice()
      console.log('payPrice', payPrice)
      this.contractSubject = payPrice.contractSubject || ''
      console.log('contractSubject', payPrice.contractSubject)
    },
    // 清空数量和应付金额
    clearNumAndPrice() {
      this.sheetAmount = null
      this.numChecked = null
      this.numText = ''
    },
    updateContractSubject() {
      const payPrice = this.getPayPrice()
      this.contractSubject = payPrice.contractSubject || ''
    },
    // 弹出购买协议
    agreementOpen() {
      this.$refs.agreement.open()
    },
    // 选中充值单位
    checkNum(item) {
      // 当前TAB的报价数据
      const payPrice = this.getPayPrice()
      if (parseInt(item) < payPrice.minBuyCount) {
        uni.showModal({
          title: '提示',
          content: `购买数量不能低于${payPrice.minBuyCount}个,如需调整请联系网点处理`,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
        return
      }
      if (parseInt(item) > payPrice.maxBuyCount) {
        uni.showModal({
          title: '提示',
          content: `今日购买额度剩余${payPrice.maxBuyCount}单，如需提高购买额度请联系网点处理`,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
        return
      }
      this.numText = ''
      this.numChecked = item
      this.getAmount()
    },
    // 输入充值单位
    changeNum() {
      if (this.numText) {
        // 当前TAB的报价数据
        const payPrice = this.getPayPrice()
        if (parseInt(this.numText) < payPrice.minBuyCount) {
          uni.showModal({
            title: '温馨提示',
            content: `购买数量不能低于${payPrice.minBuyCount}个，如需调整请联系网点处理`,
            showCancel: false,
            confirmText: '我知道了',
            confirmColor: '#006aff',
            success(res) {}
          })
          this.clearNumAndPrice()
          return
        }
        if (parseInt(this.numText) > payPrice.maxBuyCount) {
          uni.showModal({
            title: '温馨提示',
            content: `今日购买额度剩余${payPrice.maxBuyCount}单，如需提高购买额度请联系网点处理`,
            showCancel: false,
            confirmText: '我知道了',
            confirmColor: '#006aff',
            success(res) {}
          })
          this.clearNumAndPrice()
          return
        }
        this.numChecked = parseInt(this.numText)
      } else {
        this.numChecked = null
        // 清空应付金额
        this.sheetAmount = null
      }
      this.getAmount()
    },
    // 获取应付金额
    async getAmount() {
      if (this.numChecked) {
        const sheetChecked = this.getSheetChecked()
        const params = {
          payType: this.payTyper === 2 ? 11 : 2,
          electronicAccount: sheetChecked.eleNo,
          siteCode: sheetChecked.siteCode,
          quantity: this.numChecked
        }
        // 1-支付宝支付，2-汇付-微信支付，3-汇付-企业网银支付，4-汇付-个人网银支付，5-汇付-线下银行卡转账，6-汇付-支付宝，7-支付宝-支付宝小程序支付，8-支付宝-支付宝H5支付，9-支付宝-app端支付，10-钱包-pc支付，11-钱包-小程序支付，12-钱包-app支付，13-线下月结' ;
        if (this.platfrom === 'alipay') {
          params.payType = 7
        }

        if (this.isSettlementMode) {
          params.payType = 13
        }
        const res = await getPayFee(params)
        if (res.status && res.result) {
          const payPrice = this.getPayPrice()
          this.sheetAmount = res.result
          this.sheetAmount.price = payPrice.unitPrice || payPrice.unitPrice === 0 ? payPrice.unitPrice.toString() : null
          this.sheetAmount.qunantity = this.numChecked
          this.contractSubject = payPrice.contractSubject
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      }
    },
    // 跳转选择合作网点页面
    toQuerySite: debounce(function() {
      this.rechargeScene = ''
      const eleNo = this.sheetCheckedAccount.eleNo || ''
      uni.navigateTo({
        url: `/pages/buySheet/querySite/querySite?eleNo=${eleNo}`
      })
    }, 300),
    // 跳转选择电子面单页面
    toQuerySheet: debounce(function() {
      this.rechargeScene = ''
      const siteCode = this.siteCheckedAccount.siteCode || ''
      uni.navigateTo({
        url: `/pages/buySheet/querySheet/querySheet?siteCode=${siteCode}`
      })
    }, 300),
    // 手机号权限验证
    async checkPhone() {
      this.shopNotClick = false
      this.realMobile = ''
      this.sheetListByMobile = []
      this.clearMobileChecked()
      if (!this.phone) {
        return
      }
      if (!isMobile(this.phone)) {
        uni.showToast({
          title: '手机号格式有误',
          icon: 'none',
          mask: true
        })
        return
      }
      const res = await phoneAuth({ mobile: this.phone })
      if (!res.status) {
        this.item = {
          mobilePhone: this.phone
        }
        this.$refs.mobilePopup.open()
      } else {
        this.realMobile = this.phone
        this.searchSheetByMobile('start')
      }
    },
    // 手机号验证通过
    phoneCheckSuccess() {
      this.realMobile = this.phone
      this.searchSheetByMobile('start')
      this.showSheetPopup()
    },
    // 手机号查面单 - 查询电子面单列表
    async searchSheetByMobile(type) {
      if (type === 'start') {
        this.clearData()
      }
      const params = {
        mobile: this.realMobile,
        pageIndex: this.pageIndex,
        pageSize: this.pageSize
      }
      const res = await querySheetByMobile(params)
      if (res.status && res.list) {
        if (type === 'add') {
          const that = this
          that.sheetListByMobile = that.sheetListByMobile.concat(res.list)
        } else {
          this.sheetListByMobile = res.list
          this.clearMobileChecked()
        }
        this.pageTotal = Math.ceil(res.total / this.pageSize)
        if (this.pageIndex === this.pageTotal) {
          this.notMore = true
        }
      } else {
        if (type === 'add') {
          const that = this
          that.sheetListByMobile = that.siteList.concat([])
        } else {
          this.sheetListByMobile = []
          this.clearMobileChecked()
          console.log('searchSheetByMobile======')
          console.log('sheetType', this.sheetType)
          const payPrice = this.getPayPrice()
          console.log('payPrice', payPrice)
          this.contractSubject = payPrice.contractSubject || ''
          console.log('contractSubject', payPrice.contractSubject)
        }
        this.pageTotal = 0
        this.notMore = true
      }
    },
    // 手机号查面单 - 触底加载
    searchSheetNext() {
      if (!this.notMore) {
        this.pageIndex += 1
        if (this.pageIndex <= this.pageTotal) {
          this.searchSheetByMobile('add')
        }
      }
    },
    // 手机号查面单 - 数据重置
    clearData() {
      this.pageIndex = 1
      this.pageTotal = 0
      this.notMore = false
      this.$refs.sheetListPopup.goTop()
    },
    // 手机号查面单 - 展示面单列表弹窗
    showSheetPopup() {
      if (this.shopNotClick) {
        return
      }
      if (!this.realMobile) {
        uni.showToast({
          title: '请先填写手机号',
          icon: 'none',
          mask: true
        })
      } else {
        this.$refs.sheetListPopup.open()
      }
    },
    // 查看金额详情
    checkPrice() {
      if (this.isSettlementMode) {
        return
      }
      if (this.pricePopupSwitch) {
        this.$refs.pricePopup.close()
      } else {
        this.$refs.pricePopup.open()
      }
      this.pricePopupSwitch = !this.pricePopupSwitch
    },
    // 跳转充值记录
    toBuySheetHistory() {
      uni.navigateTo({
        url: this.$urls.CHARGERECORDS
      })
    },
    // 登录判断
    async needLogin() {
      // if (this.platfrom === 'weixin') {
      //   this.loginStauts = await this.needLoginWechat()
      // }
      // if (this.platfrom === 'alipay') {
      //   this.loginStauts = await this.needLoginAlipay()
      // }
      const loginRes = await this.$handleUserLogin()
      this.loginStauts = loginRes
    },
    // 立即充值
    onPay: debounce(function() {
      app.globalData.zcatTrack('面单充值下单页', '提交按钮')
      const flag = this.judgingConditions()
      if (flag) {
        // 判断条件成立
        this.payTypePay()
      }
    }, 100),
    judgingConditions() {
      const sheetChecked = this.getSheetChecked()
      const payPrice = this.getPayPrice()
      this.contractSubject = payPrice.contractSubject
      if (this.sheetType === 'account' && !this.siteCheckedAccount.siteCode) {
        uni.showToast({
          title: '请选择合作网点',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (this.sheetType === 'mobile' && !this.phone) {
        uni.showToast({
          title: '请输入手机号',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (this.sheetType === 'mobile' && !isMobile(this.phone)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none',
          mask: true
        })
        return false
      }

      if (!this.realMobile && this.sheetType === 'mobile') {
        uni.showToast({
          title: '请选择合作网点',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!sheetChecked || !sheetChecked.eleNo) {
        uni.showToast({
          title: '请选择要充值的店铺/面单账号',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (
        (payPrice.settlementMode === PAY_TYPE.OFFLINEMONTHLY && !payPrice.unitPrice && payPrice.unitPrice !== 0) ||
        (payPrice.settlementMode === PAY_TYPE.SPOT && !payPrice.unitPrice)
      ) {
        uni.showToast({
          title: '报价不能为空，请重新选择电子面单获取报价',
          icon: 'none',
          mask: true
        })
        this.getAmount()
        return false
      }
      // console.log('-----sheetAmount:',this.sheetAmount)
      // console.log('-----qunantity:', this.sheetAmount && this.sheetAmount.qunantity)
      if (!this.sheetAmount || !this.sheetAmount.qunantity) {
        uni.showToast({
          title: '请输入充值数量',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!this.isSettlementMode && this.payTyper === 2 && this.reduceMoney) {
        uni.showToast({
          title: '钱包余额不足',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!this.agreementChecked) {
        uni.showToast({
          title: '请同意购买协议',
          icon: 'none',
          mask: true
        })
        return false
      }
      // #ifdef MP-WEIXIN
      if (this.contractSubject && this.payTyper === 1) {
        uni.showToast({
          title: '当前仅支持支付宝支付，其他支付渠道优化中',
          icon: 'none',
          mask: true
        })
        return false
      }
      // #endif
      if (this.contractSubject && this.payTyper === 2) {
        uni.showToast({
          title: '当前仅支持支付宝支付，其他支付渠道优化中',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (
        !this.sheetAmount ||
        (payPrice.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
          !this.sheetAmount.totalFee &&
          this.sheetAmount.totalFee !== 0) ||
        (payPrice.settlementMode === PAY_TYPE.SPOT && !this.sheetAmount.totalFee)
      ) {
        uni.showToast({
          title: '正在获取费用明细...',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (this.sheetAmount.unitPrice !== payPrice.unitPrice) {
        uni.showToast({
          title: '页面太久未刷新，请刷新后重新下单',
          icon: 'none',
          mask: true
        })
        return false
      }
      return true
    },
    payTypePay() {
      if (this.paySwitch) {
        this.paySwitch = false
        uni.showLoading()
        if (this.isSettlementMode) {
          uni.hideLoading()
          this.settlementModeTwoConfirm()
          return
        }
        if (this.payTyper === 2) {
          this.onWalletPay()
          return
        }
        if (this.platfrom === 'weixin') {
          this.onPayWechat()
        }
        if (this.platfrom === 'alipay') {
          this.onPayAlipay()
        }
        if (this.options?.customer) {
          app.globalData.zcatTrack('扫码-面单充值页', this.platfrom, this.options.customer)
        }
      }
    },
    // 下月结单
    async onSettlementMode() {
      const that = this
      const sheetChecked = this.getSheetChecked()
      const params = {
        siteCode: sheetChecked.siteCode, // 网点code
        electronicAccount: sheetChecked.eleNo, // 面单账号
        price: this.sheetAmount.price, // 单价
        qunantity: this.sheetAmount.qunantity, // 充值数量
        rechargeScene: this.rechargeScene
      }
      const orderRes = await createRechargeAppOrder(params)
      if (orderRes.status && orderRes.result) {
        uni.hideLoading()
        if ([201, 202].indexOf(orderRes.statusCode) !== -1) {
          console.log('-----201-202:', orderRes)
          showTip(orderRes.message || '下单成功', '', 2000)
        }
        app.globalData.zcatTrack(this.authCode, orderRes.result, '线下月结下单')
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: 13 })
        if (payRes.status) {
          that.paySwitch = true
          // 支付成功后清空页面数据
          that.clearPageData()
          that.toBuySheetHistory()
        } else {
          that.paySwitch = true
          uni.showToast({
            title: payRes.message,
            icon: 'none',
            mask: true
          })
        }
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 118) {
        that.paySwitch = true
        uni.showModal({
          title: '温馨提示',
          content: orderRes.message,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
      } else {
        that.paySwitch = true
        uni.hideLoading()
        uni.showToast({
          title: orderRes.message,
          icon: 'none',
          mask: true
        })
      }
    },
    // 钱包 - 充值逻辑
    async onWalletPay() {
      const that = this
      const sheetChecked = this.getSheetChecked()
      const params = {
        siteCode: sheetChecked.siteCode, // 网点code
        electronicAccount: sheetChecked.eleNo, // 面单账号
        price: this.sheetAmount.price, // 单价
        qunantity: this.sheetAmount.qunantity, // 充值数量
        rechargeScene: this.rechargeScene
      }
      const orderRes = await createRechargeAppOrder(params)
      if (orderRes.status && orderRes.result) {
        this.orderNo = orderRes.result
        uni.navigateTo({
          url: `/pagesActivity/openCasher/openCasher?tradeNo=${orderRes.result}`
        })
        uni.hideLoading()
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 118) {
        that.paySwitch = true
        uni.showModal({
          title: '温馨提示',
          content: orderRes.message,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
      } else {
        uni.hideLoading()
        showTip(orderRes.message, '', 2000)
        that.paySwitch = true
      }
    },
    // 微信 - 充值API调用
    async onPayWechat() {
      const that = this
      const sheetChecked = this.getSheetChecked()
      const params = {
        // payType: 2, // 1-支付宝, 2-汇付-微信支付,3-汇付-企业网银支付,4-汇付-个人网银支付,5-汇付-线下银行卡转账,6-汇付-支付宝，7-支付宝-支付宝小程序支付，8-支付宝-支付宝H5支付，9-支付宝-app端支付
        // shopName: sheetChecked.shopName, // 商户名称
        // transFeePayerType: 1, // 服务费承担方
        // totalFee: this.sheetAmount.totalFee, // 总费用
        // serviceAmount: this.sheetAmount.serviceFee, // 服务费
        // payFee: this.sheetAmount.payFee, // 面单费
        siteCode: sheetChecked.siteCode, // 网点code
        electronicAccount: sheetChecked.eleNo, // 面单账号
        price: this.sheetAmount.price, // 单价
        qunantity: this.sheetAmount.qunantity, // 充值数量
        rechargeScene: this.rechargeScene
      }
      const orderRes = await createRechargeAppOrder(params)
      if (orderRes.status && orderRes.result) {
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: 2 })
        if (payRes.status && payRes.result) {
          uni.requestPayment({
            provider: 'wxpay',
            orderInfo: '',
            timeStamp: payRes.result.timeStamp,
            nonceStr: payRes.result.nonceStr,
            package: payRes.result.prepayId,
            signType: payRes.result.signType,
            paySign: payRes.result.paySign,
            success(res) {
              that.paySwitch = true
              uni.hideLoading()
              // 支付成功后清空页面数据
              that.clearPageData()
              setTimeout(() => {
                showTip('支付成功', '', 2000)
              }, 1000)
              that.toBuySheetHistory()
            },
            fail(err) {
              that.paySwitch = true
              uni.hideLoading()
              setTimeout(() => {
                showTip('支付失败，请重试', '', 2000)
              }, 1000)
              that.toBuySheetHistory()
            }
          })
        } else {
          that.paySwitch = true
          uni.hideLoading()
          uni.showToast({
            title: payRes.message,
            icon: 'none',
            mask: true
          })
        }
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 118) {
        that.paySwitch = true
        uni.showModal({
          title: '温馨提示',
          content: orderRes.message,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
      } else {
        that.paySwitch = true
        uni.hideLoading()
        uni.showToast({
          title: orderRes.message,
          icon: 'none',
          mask: true
        })
      }
    },
    // 支付宝 - 充值逻辑
    onPayAlipay() {
      const that = this
      // 判断是否开通钱包和代扣
      wxLogin().then(async res => {
        const walletRes = await getAlipayWallet({ channel: 'alipayMiniProgram', authCode: res.authCode })
        if (walletRes.result) {
          this.authCode = res.authCode
          const checked = await that.walletCheck(walletRes)
          if (!checked) {
            that.paySwitch = true
            uni.hideLoading()
            return
          }
          // 支付
          that.alipayApi()
        } else {
          uni.hideLoading()
          showTip('网络错误，请刷新重试', '', 2000)
          that.paySwitch = true
        }
      })
    },
    // 支付宝 - 支付API
    async alipayApi() {
      const that = this
      const sheetChecked = this.getSheetChecked()
      const params = {
        // payType: 7, // 1-支付宝, 2-汇付-微信支付,3-汇付-企业网银支付,4-汇付-个人网银支付,5-汇付-线下银行卡转账,6-汇付-支付宝，7-支付宝-支付宝小程序支付，8-支付宝-支付宝H5支付，9-支付宝-app端支付
        // shopName: sheetChecked.shopName, // 商户名称
        // transFeePayerType: this.sheetAmount.transFeePayerType, // 服务费承担方
        // totalFee: this.sheetAmount.totalFee, // 总费用
        // serviceAmount: this.sheetAmount.serviceFee, // 服务费
        // payFee: this.sheetAmount.payFee, // 面单费
        siteCode: sheetChecked.siteCode, // 网点code
        electronicAccount: sheetChecked.eleNo, // 面单账号
        price: this.sheetAmount.price.toString(), // 单价
        qunantity: this.sheetAmount.qunantity, // 充值数量
        rechargeScene: this.rechargeScene
      }
      const orderRes = await createRechargeAppOrder(params)
      if (orderRes.status && orderRes.result) {
        app.globalData.zcatTrack(this.authCode, orderRes.result, '支付宝小程序')
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: 7 })
        if (payRes.status && payRes.result) {
          // #ifdef MP-ALIPAY
          my.tradePay({
            orderStr: payRes.result.nonceStr,
            success: res => {
              that.paySwitch = true
              uni.hideLoading()
              if (res.resultCode === '9000') {
                uni.showToast({
                  title: `支付成功`,
                  icon: 'none',
                  mask: true
                })
                // 支付成功后清空页面数据
                that.clearPageData()
              } else {
                showTip('支付失败，请重试', '', 2000)
              }
              that.toBuySheetHistory()
            },
            fail: err => {
              that.paySwitch = true
              uni.hideLoading()
              uni.showToast({
                title: `支付失败，请重试`,
                icon: 'none',
                mask: true
              })
              that.toBuySheetHistory()
            }
          })
          // #endif
        } else {
          that.paySwitch = true
          uni.hideLoading()
          uni.showToast({
            title: payRes.message,
            icon: 'none',
            mask: true
          })
        }
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 118) {
        that.paySwitch = true
        uni.showModal({
          title: '温馨提示',
          content: orderRes.message,
          showCancel: false,
          confirmText: '我知道了',
          confirmColor: '#006aff',
          success(res) {}
        })
      } else {
        that.paySwitch = true
        uni.hideLoading()
        uni.showToast({
          title: orderRes.message,
          icon: 'none',
          mask: true
        })
      }
    },
    // 验证支付宝钱包和代扣状态，并跳转
    walletCheck(walletRes) {
      let checked = true
      // 未开通钱包 && 未开通代扣
      if (!walletRes.result.walletStatusOpened && !walletRes.result.withHoldStatusOpened) {
        checked = false
        this.toSceneWallet(walletRes)
      }
      // 未开通钱包 &&  已开通代扣（非常规场景）
      if (!walletRes.result.walletStatusOpened && walletRes.result.withHoldStatusOpened) {
        checked = false
        this.toSceneWallet(walletRes)
      }
      // 已开通钱包 && 未开通代扣
      if (walletRes.result.walletStatusOpened && !walletRes.result.withHoldStatusOpened) {
        checked = false
        this.toPaySignCenter(walletRes)
      }
      return checked
    },
    // 跳转场景钱包端签约页面
    toSceneWallet(walletRes) {
      console.log('-----toSceneWallet:', walletRes.result.walletBindToken)
      // returnUrl: walletRes.result.withHoldSignUrl
      // 跳转场景钱包端签约页面
      SceneWallet.goToSign({
        bizScene: 'INNER_SCENE_WALLET',
        bindToken: walletRes.result.walletBindToken,
        returnUrl: walletRes.result.withHoldSignUrl
      })
    },
    // 跳转代扣签约页面
    toPaySignCenter(walletRes) {
      console.log('----toPaySignCenter:', walletRes)
      my.paySignCenter({
        signStr: walletRes.result.withHoldSignUrl,
        success: result => {
          switch (result.resultStatus) {
            case '7000':
              uni.showToast({
                title: '开通成功！',
                icon: 'none',
                mask: true
              })
              break
            case '6001':
            case '6002':
            case '7002':
              uni.showToast({
                title: '开通失败，请重试！',
                icon: 'none',
                mask: true
              })
              break
          }
        },
        fail: () => {
          uni.showToast({
            title: '开通失败，请重试！',
            icon: 'none',
            mask: true
          })
        }
      })
    },
    // 获取当前TAB的面单数据（合作网点查询/手机号查询）
    getSheetChecked() {
      let sheetChecked
      if (this.sheetType === 'account') {
        sheetChecked = this.sheetCheckedAccount
      } else if (this.sheetType === 'mobile') {
        sheetChecked = this.sheetCheckedByMobile
      }
      return sheetChecked
    },
    // 获取当前tab的面单单价（合作网点查询/手机号查询）
    getPayPrice() {
      let payPrice
      if (this.sheetType === 'account') {
        payPrice = this.payPriceSite
      } else if (this.sheetType === 'mobile') {
        payPrice = this.payPriceMobile
      }
      return payPrice
    },
    clearSite() {
      this.SET_SITE_CHECKED_ACCOUNT({})
      this.SET_PAY_PRICE_SITE({})
      this.clearNumAndPrice()
    },
    clearEleNo() {
      this.SET_SHEET_CHECKED_ACCOUNT({})
      this.SET_PAY_PRICE_SITE({})
      this.clearNumAndPrice()
    },
    // 销毁页面时，清空数据
    clearPageData() {
      this.SET_SITE_CHECKED_ACCOUNT({})
      this.SET_SHEET_CHECKED_ACCOUNT({})
      this.SET_SHEET_CHECKED_BY_MOBILE({})
      this.SET_PAY_PRICE_SITE({})
      this.SET_PAY_PRICE_MOBILE({})
      this.clearNumAndPrice()
    },
    // 销毁手机号查单数据
    clearMobileChecked() {
      this.SET_SHEET_CHECKED_BY_MOBILE({})
      this.SET_PAY_PRICE_MOBILE({})
    },
    // 查询支付是否成功
    queryDetail() {
      electronicRechargeOrderDetailApi({
        orderNo: this.orderNo
      }).then(res => {
        const { status, result } = res
        /**
         *1、支付成功：status为2、3、4、5：待充号、已充号、退款中、已退款
         *2、支付失败：status为6：已取消
         *3、超时未完成支付：status为7：已关闭
         */
        if (status) {
          if ([2, 3, 4, 5].includes(result.status)) {
            // 支付成功后清空页面数据
            this.clearPageData()
            setTimeout(() => {
              showTip('支付成功', '', 2000)
            }, 1000)
            this.toBuySheetHistory()
          }
        } else {
          setTimeout(() => {
            showTip('支付失败，请重试', '', 2000)
          }, 1000)
          this.toBuySheetHistory()
        }
        this.orderNo = undefined
      })
    },
    settlementModeTwoConfirm() {
      this.$refs.settlementModeConfirm.open()
      this.paySwitch = true
    },
    concelSettlement() {
      this.$refs.settlementModeConfirm.close()
    },
    confirmSettlement() {
      this.$refs.settlementModeConfirm.close()
      if (this.paySwitch) {
        this.paySwitch = false
        uni.showLoading()
        this.onSettlementMode()
      }
    },
    inProgressOrder(msg) {
      const that = this
      that.paySwitch = true
      uni.hideLoading()
      uni.showModal({
        title: '提示',
        content: msg,
        cancelText: '取消',
        confirmText: '去完成',
        confirmColor: '#0659EE',
        cancelColor: '#999',
        success: res => {
          if (res.confirm) {
            that.toBuySheetHistory()
          }
        }
      })
    }
  }
}
</script>
<style lang="scss">
@import './buySheet.scss';
</style>
