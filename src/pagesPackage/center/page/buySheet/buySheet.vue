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
            <view class="type-value arrow" :class="{ gray: !siteCheckedAccount.siteCode }">{{
              siteCheckedAccount.siteCode ? siteCheckedAccount.siteName : '请选择合作网点'
            }}</view>
          </view>
          <view class="sheet-type" :class="!siteCheckedAccount.siteCode ? 'disable' : ''" @tap="toQuerySheet">
            <view class="type-title">面单账号</view>
            <view class="type-value arrow" :class="{ gray: !sheetCheckedAccount.eleNo }">{{
              !siteCheckedAccount.siteCode ? '请先选择合作网点' : sheetCheckedAccount.eleNo || '请选择面单账号'
            }}</view>
          </view>
        </view>
        <view v-if="sheetType === 'mobile'" class="sheet-form-item">
          <view class="sheet-type">
            <view class="type-title">手机号</view>
            <input
              v-model="phone"
              type="number"
              placeholder="请输入手机号"
              placeholder-class="placeholderClass"
              @blur="checkPhone"
            />
          </view>
          <view class="sheet-type" :class="!realMobile ? 'disable' : ''" @tap="showSheetPopup">
            <view class="type-title">面单账号</view>
            <view class="type-value arrow" :class="{ gray: !sheetCheckedByMobile.eleNo }">{{
              !realMobile ? '请先填写手机号' : sheetCheckedByMobile.eleNo || '请选择面单账号'
            }}</view>
          </view>
        </view>
      </view>
      <view class="sheet-type">
        <view class="type-title">面单单价</view>
        <view class="type-value" :class="{ gray: !payPrice.unitPrice }"
          >{{ payPrice.unitPrice || '暂无单价（选择面单号自动带出）' }}{{ payPrice.unitPrice ? '元' : '' }}</view
        >
      </view>
      <view
        class="sheet-type last linefeed"
        :class="{
          notclick:
            !payPrice.unitPrice && (sheetType === 'account' ? !sheetCheckedAccount.eleNo : !sheetCheckedByMobile.eleNo)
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
            <input v-model="numText" type="number" class="num-input" placeholder="请输入数量" @blur="changeNum" />
            <view class="num-unit">单</view>
          </view>
        </view>
      </view>
    </view>
    <view class="sheet-paytype">
      <view class="paytype-title">支付方式</view>
      <view class="paytype-box">
        <view
          class="paytype-icon"
          :class="[{ weixin: platfrom === 'weixin' }, { alipay: platfrom === 'alipay' }]"
        ></view>
        <view class="paytype-name">{{ platfrom === 'weixin' ? '微信支付' : '支付宝' }}</view>
        <view v-if="platfrom === 'alipay'" class="paytype-hint">0手续费</view>
        <view class="paytype-icon radio"></view>
      </view>
      <view class="paytype-more">更多支付方式接入中...</view>
    </view>
    <view class="pay-history">充值记录</view>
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
        <view class="amount-text">{{ amount }}</view>
        <view class="amount-icon" :class="{ open: pricePopupSwitch }"></view>
      </view>
      <view class="sheet-submit">立即充值</view>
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
    <sheet-list-by-mobile ref="sheetListPopup" :sheetList="sheetListByMobile"></sheet-list-by-mobile>
    <!-- 费用明细弹窗 -->
    <price
      ref="pricePopup"
      @pricePopupClose="
        () => {
          pricePopupSwitch = false
        }
      "
    ></price>
    <!-- 手机号验证 -->
    <mobile-verification ref="mobilePopup" :item="item" @success="phoneCheckSuccess"></mobile-verification>
  </view>
</template>

<script>
import { mapState } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { isMobile } from '../../../../utils/util'
import price from './components/price'
import loginHint from './components/loginHint'
import agreement from './components/agreement'
import sheetListByMobile from './components/sheetListByMobile'
import mobileVerification from './components/mobileVerification'
import vanPopup from '../../../../components/popup/index'
import {
  getSheetListApi,
  createMiniOrderApi,
  toPayApi,
  cancelOrderApi,
  wxGetUserInfo,
  setBuriedPoint,
  miniappLogin,
  login,
  wxLogin,
  getPayPriceApi,
  phoneAuth,
  querySheetByMobile
} from '../../../../utils/service'
// 配置信息
const app = getApp()
export default {
  components: {
    agreement,
    sheetListByMobile,
    price,
    loginHint,
    mobileVerification,
    vanPopup
  },
  data() {
    return {
      platfrom: getPlatform(),
      item: null, // 用于做手机号验证
      phone: '', // 输入的手机号
      loginStauts: null, // 是否登录
      sheetType: 'account', // 充值方式
      realMobile: '', // 已认证的手机号
      agreementChecked: false, // 协议状态
      pricePopupSwitch: false, // 金额详情弹窗开关状态
      numList: [100, 500, 1000, 5000], // 充值单位
      numChecked: null, // 选中的充值单位
      numText: '', // 输入的充值单位
      amount: 0, // 应付金额
      sheetListByMobile: [
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        },
        {
          eleNo: '1',
          eleSheetType: '类型',
          platformId: '电子面单名称-历史',
          desc: '中文类型'
        }
      ]
    }
  },
  computed: {
    ...mapState({
      siteCheckedAccount: state => state.buySheet.siteCheckedAccount, // 选中的合作网点
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount, // 通过合作网点查询 - 选中的电子面单
      sheetCheckedByMobile: state => state.buySheet.sheetCheckedByMobile, // 通过手机号查询 - 选中的电子面单
      payPrice: state => state.buySheet.payPrice // 面单报价
    })
  },
  async onLoad(options) {
    // 进入购买面单页面
    // 获取是否开启登录模式
    const { status } = await this.isNeedLoginHandler()
    console.log('获取是否开启登录模式', status)

    if (status) {
      // 登录逻辑
    }
  },
  onShow() {
    this.loginStauts = false
    this.orderNo = ''
    this.onShowClone3389()
  },
  onShareAppMessage() {},
  methods: {
    // 充值方式切换
    sheetTypeCheck(type) {
      this.sheetType = type
    },
    // 弹出购买协议
    agreementOpen() {
      this.$refs.agreement.open()
    },
    // 选中充值单位
    checkNum(item) {
      this.numChecked = item
      this.getAmount()
    },
    // 输入充值单位
    changeNum() {
      if (parseInt(this.numText) < this.payPrice.minBuyCount) {
        uni.showToast({
          title: `充值数量最少不能低于${this.payPrice.minBuyCount}个`,
          icon: 'none',
          mask: true
        })
        this.numText = ''
        return
      }
      if (parseInt(this.numText) > this.payPrice.maxBuyCount) {
        uni.showToast({
          title: `充值数量最多不能超过${this.payPrice.maxBuyCount}个`,
          icon: 'none',
          mask: true
        })
        this.numText = ''
        return
      }
      this.numChecked = parseInt(this.numText)
    },
    // 获取应付金额
    async getAmount() {
      const params = {
        payType: 2,
        companyId: sheetType === 'account' ? sheetCheckedAccount.eleNo : sheetCheckedByMobile.eleNo,
        siteCode: sheetType === 'account' ? sheetCheckedAccount.siteCode : sheetCheckedByMobile.siteCode,
        quantity: this.numChecked
      }
      const res = await getPayPriceApi(params)
      if (res.status && res.result) {
        this.amount = res.result
      }
    },
    // 跳转选择合作网点页面
    toQuerySite() {
      uni.navigateTo({
        url: '/pagesPackage/center/page/buySheet/querySite/querySite'
      })
    },
    // 跳转选择电子面单页面
    toQuerySheet() {
      if (!this.siteCheckedAccount.siteCode) {
        uni.showToast({
          title: '请先选择合作网点',
          icon: 'none',
          mask: true
        })
      } else {
        uni.navigateTo({
          url: `/pagesPackage/center/page/buySheet/querySheet/querySheet?siteCode=${this.siteCheckedAccount.siteCode}`
        })
      }
    },
    // 手机号权限验证
    async checkPhone() {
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
        this.searchSheetByMobile()
      }
    },
    // 手机号验证通过
    phoneCheckSuccess() {
      this.checkPhone()
    },
    // 手机号查面单 - 查询电子面单列表
    async searchSheetByMobile() {
      const res = await querySheetByMobile({ mobile: this.realMobile })
      console.log(res, 'ress')
      if (res && res.result && res.result.length) {
        this.sheetListByMobile = res.result
      }
    },
    // 手机号查面单 - 展示面单列表弹窗
    showSheetPopup() {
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
      if (this.pricePopupSwitch) {
        this.$refs.pricePopup.close()
      } else {
        this.$refs.pricePopup.open()
      }
      this.pricePopupSwitch = !this.pricePopupSwitch
    },
    // -------------------------------- //
    agreeAgreement() {
      this.isAgree = true
      this.agreementVisible = false
    },
    showAgreement() {
      this.agreementVisible = true
    },
    closeAgreement() {
      this.agreementVisible = false
    },
    /**
     * Lifecycle function--Called when page show
     */
    onShowClone3389() {
      console.log('buySheet-onShow')
      this.handleUserAuth()
      // if (this.formData.iptValue) {
      // 	this.getSheetList()
      // }
    },

    bindChange(e) {
      const val = e.detail.value
      console.log(val)
      this.setData({
        changeSite: val
      })
    },

    closeTk() {
      this.setData({
        showTk: false
      })
    },

    confirmSite() {
      const siteList = this.sheetList
      const index = this.changeSite[0]
      this.setData({
        'formData.sheetLabel': siteList.length > 0 ? `${siteList[index].siteName}(${siteList[index].siteCode})` : '',
        'formData.maxBuyNum': siteList.length > 0 ? siteList[index].remainCount : '',
        'formData.count': siteList.length > 0 ? siteList[index].count : '',
        'formData.buyNum': '',
        sheetActiveItem: siteList.length > 0 ? siteList[index] : '',
        sheetNumActiveIndex: '',
        showTk: false,
        calculateMoney: {
          totalPrice: 0,
          sheetPrice: 0,
          servicePrice: 0,
          transFeePayerType: null
        }
      })
      console.log(this.list)
    },
    isNeedLoginHandler() {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            status: false
          })
        }, 3000)
      })
    },

    onAgree() {
      this.setData({
        isAgree: true
      })
    },

    initConfig(index) {
      const config = index === '1' ? chargeConfig.sheet : chargeConfig.phone
      this.setData({
        formConfig: config
      })
    },

    initData() {
      this.setData({
        formData: {
          iptValue: '',
          // 面单or手机号
          sheetLabel: '',
          // 面单label
          maxBuyNum: 0,
          // 今日还可以购买数量
          buyNum: '',
          // 购买数量
          count: 0,
          // 每日购买限额
          payMoney: 0 // 支付金额
        }
      })
      this.sheetActiveItem = {}
      this.calculateMoney = {
        totalPrice: 0,
        sheetPrice: 0,
        servicePrice: 0,
        transFeePayerType: null
      }
      this.setData({
        sheetIndex: 0,
        sheetList: []
      })
    },

    // 充值
    async onCharge() {
      const sheet = this.sheetActiveItem
      const formData = this.formData // 判断可买的最大单数
      const that = this
      if (formData.buyNum * 1 > sheet.remainCount) {
        uni.showToast({
          title: `购买数量已达上限，今日还可购买${sheet.remainCount}单，请重新选择购买数量`,
          icon: 'none',
          mask: true
        })
        return
      }

      if (!this.formData.buyNum) {
        uni.showToast({
          title: `请输入购买数量`,
          icon: 'none',
          mask: true
        })
        return
      }
      if (!this.isAgree) {
        uni.showToast({
          title: `请先勾选快递服务协议`,
          icon: 'none',
          mask: true
        })
        return
      }
      if (!sheet.realName) {
        const url = this.$urls.REALNAMEPAGE
        uni.showModal({
          title: '',
          content: '电子面单未实名，请实名后充值',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              uni.navigateTo({
                url: `${url}?siteCode=${sheet.siteCode}&companyId=${sheet.companyId}`
              })
            } else if (res.cancel) {
              // console.log('用户点击取消')
            }
          }
        })
        return
      }
      const params = {} // 查询入参

      params.qunantity = this.calculateMoney.qunantity
      params.companyId = this.sheetActiveItem.companyId
      params.expressNo = this.sheetActiveItem.expressNo || 'ZTO'
      params.siteCode = this.sheetActiveItem.siteCode
      params.price = Math.round(this.sheetActiveItem.sheetPrice * 100)
      params.payFee = Math.round(this.calculateMoney.sheetPrice * 100)
      params.serviceAmount = Math.round(this.calculateMoney.servicePrice * 100)
      params.totalFee = Math.round(this.calculateMoney.totalPrice * 100)
      params.transFeePayerType = this.sheetActiveItem.transFeePayerType
      uni.showLoading({
        title: '下单中...',
        mask: true
      })
      const res = await createMiniOrderApi(params)
      try {
        if (res.status) {
          this.orderNo = res.result
          const payRes = await toPayApi({
            orderNo: res.result
          })
          uni.hideLoading()
          try {
            if (payRes.status) {
              uni.requestPayment({
                timeStamp: payRes.result.timeStamp,
                nonceStr: payRes.result.nonceStr,
                package: payRes.result.prepayId,
                signType: payRes.result.signType,
                paySign: payRes.result.paySign,

                success(res) {
                  that.orderNo = ''
                  uni.showToast({
                    title: `充值成功`,
                    icon: 'none',
                    mask: true
                  })
                },

                fail(res) {
                  that.cancelOrder()
                  console.log(res)
                }
              })
            } else {
              this.cancelOrder()
              uni.showModal({
                title: '',
                content: payRes.message,
                showCancel: false,
                cancelColor: '#333333',
                confirmColor: '#0659EE'
              })
            }
          } catch (e) {
            console.log('唤起支付失败：', e)
          }
        } else {
          uni.hideLoading()
          uni.showModal({
            title: '',
            content: res.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
        }
      } catch (e) {
        uni.hideLoading()
        console.log('下单失败：', e)
      }
      // wx.showToast({
      //   title: `跳转充值`,
      //   icon: 'none',
      //   mask: true
      // })
    },
    // 取消订单
    async cancelOrder() {
      const calcelData = await cancelOrderApi({
        orderNo: this.orderNo
      })
      this.orderNo = ''
    },
    changeTabActive(index) {
      this.setData({
        activeTabIndex: index
      })
    },

    onTab(event) {
      const currentTarget = event.currentTarget
      const index = currentTarget.dataset.index // 切换tab样式

      this.changeTabActive(index) // 切换配置

      this.initConfig(index) // 重置数据

      this.initData()
    },

    async getSheetList(e) {
      this.sheetList = []
      this.formData.sheetLabel = ''
      this.formData.maxBuyNum = 0
      this.sheetActiveItem = {}
      this.formData.buyNum = ''
      this.sheetNumActiveIndex = ''
      this.calculateMoney = {
        totalPrice: 0,
        sheetPrice: 0,
        servicePrice: 0,
        transFeePayerType: null
      }
      if (!this.formData.iptValue) {
        if (this.activeTabIndex === '1') {
          // 面单账号充值
          uni.showToast({
            title: `请输入面单账号`,
            icon: 'none',
            mask: true
          })
          return false
        }
        // 手机号充值
        uni.showToast({
          title: `请输入手机号`,
          icon: 'none',
          mask: true
        })
        return false
      }
      const params = {} // 查询入参

      if (this.activeTabIndex === '1') {
        // 面单账号充值
        params.companyId = this.formData.iptValue
      } else {
        // 手机号充值
        params.phone = this.formData.iptValue
      }

      const res = await getSheetListApi(params)

      try {
        if (res.status) {
          const canList = res.result.filter(item => item.sheetType === 1)
          console.log(canList)
          const list = canList.map(item => {
            return {
              value: item.companyId,
              // 电子面单号
              label: item.siteName,
              // 电子面单网点名
              ...item
            }
          })
          console.log(list)
          if (list.length === 1) {
            this.$nextTick(() => {
              this.sheetList = list
              this.formData.sheetLabel = `${list[0].siteName}(${list[0].siteCode})`
              this.formData.maxBuyNum = list[0].remainCount
              this.formData.count = list[0].count
              this.sheetActiveItem = list[0]
              this.showTk = false
            })
          } else {
            this.$nextTick(() => {
              this.sheetList = list
              this.showTk = true
            })
          }
        } else {
          this.setData({
            sheetList: []
          })
          uni.showModal({
            title: '',
            content: res.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
        }
      } catch (e) {
        console.log('获取电子面单网点失败：', e)
      }
    },

    // 计算需要支付的钱
    async calculatePayMoney(buyNum) {
      const sheet = this.sheetActiveItem // 查询需要支付的金额

      const res = await getPayPriceApi({
        payType: 2,
        companyId: sheet.companyId,
        // 电子面单号
        siteCode: sheet.siteCode,
        // 电子面单网点编号
        quantity: buyNum // 购买数量
      })

      if (res.status) {
        // 赋值支付金额
        this.setData({
          calculateMoney: res.result
        })
      }
    },

    onBuyNumBlur(e) {
      const sheet = this.sheetActiveItem
      console.log(this.sheetActiveItem)
      const currentValue = e.detail.value // 判断可买的最大单数
      if (currentValue * 1 < sheet.minBuyCount) {
        uni.showToast({
          title: `购买数量最低为${sheet.minBuyCount}单，请重新输入购买数量`,
          icon: 'none',
          mask: true
        })
        return
      }
      if (currentValue * 1 > sheet.remainCount) {
        uni.showToast({
          title: `购买数量已达上限，今日还可购买${sheet.remainCount}单，请重新选择购买数量`,
          icon: 'none',
          mask: true
        })
        return
      }

      console.log(this.formData) // 计算金额

      this.calculatePayMoney(currentValue)
    },

    // 购买数量输入框事件
    onBuyNumInput(e) {
      const value = e.detail.value
      const buyNumArr = ['20', '50', '80', '100']
      const index = buyNumArr.findIndex(item => item === value)
      this.setData({
        'formData.buyNum': value
      })

      if (typeof index !== 'undefined') {
        this.setData({
          sheetNumActiveIndex: String(index + 1)
        })
      }
    },

    // 购买数量点击事件
    onSheetNum(e) {
      const num = e.target.dataset.num
      const index = e.target.dataset.index // 当前选中的可购买数是否满足

      if (num > (this.sheetActiveItem.remainCount || 0)) {
        return false
      } // 更新当前态

      this.setData({
        sheetNumActiveIndex: index
      }) // 更新购买数量

      this.setData({
        'formData.buyNum': num
      }) // 计算金额

      this.calculatePayMoney(num)
    },

    // 账号输入事件
    onInputAccount(e) {
      // 获取面单数据
      this.setData({
        'formData.iptValue': e.detail.value
      }) // this.getSheetList(e)
    },

    // 查看明细
    showDetail(e) {
      this.setData({
        detailVisible: true
      })
    },

    // 关闭明细
    closeDetail(e) {
      this.setData({
        detailVisible: false
      })
    },

    sheetListChange(e) {
      const activeIndex = e.detail.value
      const activeSheet = this.sheetList[activeIndex]
      console.log('activeSheet', activeSheet) // 更新select显示值

      this.setData({
        'formData.sheetLabel': activeSheet.label
      }) // 更新今日还可以购买数量

      this.setData({
        'formData.maxBuyNum': activeSheet.remainCount
      }) // 缓存当前选中面单数据

      this.setData({
        sheetActiveItem: activeSheet
      })
    },

    /**
     * 判断登录授权
     */
    handleUserAuth() {
      if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
        wxGetUserInfo().then(res => {
          if (!res) {
            this.setData({
              authVisible: true
            })
            return false
          }
          if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            wxLogin()
              .then(res => miniappLogin(res))
              .then(res => {
                console.log(res)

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
                console.log(app.globalData.store.getters, '微信授权信息')
                return true
              })
          } else {
            return true
          }
        })
        return false
      }

      return true
    },

    // 判断支付宝登录搜全
    handleAlipayUserAuth() {},

    /**
     * 获取用户信息
     */
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      } // 登录

      login().then(() => {
        this.onShowClone3389({})
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.setData({
          needLogin: true
        })
        this.closeAuthPopup() // 数据埋点

        const params = {
          eventId: '00002'
        }
        setBuriedPoint(params)
      })
    },

    /**
     * 关闭授权弹窗
     */
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    onBuyHistory() {
      console.log('onBuyHistory')

      if (!this.handleUserAuth()) {
        return
      }

      uni.navigateTo({
        url: '/pagesPackage/center/page/bugSheetHistory/bugSheetHistory'
      })
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    }
  }
}
</script>
<style lang="scss">
@import './buySheet.scss';
</style>
