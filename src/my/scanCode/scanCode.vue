<template>
  <view class="loadingwrap">
    <view v-if="loginStauts" class="loading">
      <image src="https://fscdn.zto.com/fs41/M09/DC/A9/CgRRbWTLFqWAbCwkAAWzKcBVCr8244.gif" />
      <view
        v-if="query && ['shenzhou', 'sms', 'userRemindSms'].includes(query.source) && showSiteAplayAccountWalletOpened"
        class="loadingtext"
        >网点钱包开通成功，请至神州面单报价设置-收款账号设置页面，开启直链充值并设置充值模式</view
      >
      <view
        v-else-if="query && ['shenzhou', 'sms', 'userRemindSms'].includes(query.source) && showNotCommonAplayAccount"
        class="loadingtext"
        >当前支付宝账号与网点维护的支付宝收款账号不同，请使用审核通过的支付宝账号扫码开通钱包</view
      >
      <view
        v-else-if="query && ['shenzhou', 'sms', 'userRemindSms'].includes(query.source) && showCycleQueryWallet"
        class="loadingtext"
        ><p>正在获取支付宝开通状态，请刷新页面获取最新结果</p>
        <view class="refreshWallet" @tap="refreshWalletM">刷新</view>
      </view>
      <view v-else-if="query && ['shenzhou', 'sms', 'userRemindSms'].includes(query.source)" class="loadingtext"></view>
      <view v-else class="loadingtext">随充随用，面单余额实时到账</view>
    </view>
    <view v-if="!loginStauts" class="login">
      <image class="login-img" src="https://fscdn.zto.com/fs41/M08/E8/D3/CgRRbWVXDo-AFo0KAABRSkspoPg508.png" />
      <view class="login-txt">您当前尚未登录</view>
      <view class="login-txt-two">登录后才能使用面单充值哦~</view>
      <view class="login-btn" @tap="toLogin">登录</view>
    </view>
  </view>
</template>

<script>
import { mapMutations } from 'vuex'
import { SceneWallet } from 'ep-open-tool-mini'
import { getPlatform } from '@/utils/compatible'
import { getElectronicAccountDetailApi } from '@/api/scanCodeApi/scanCodeApi'
import { qrcodeMixin } from '../mixins/qrcodeMixin'
import { bindProxyEmpApi, getAliWalletSignUrlApi } from '@/api/buySheet/buySheet'
import { wxLogin } from '@/utils/service'
import { showTip, parseUrlParams } from '@/utils/util'

const app = getApp()
export default {
  mixins: [qrcodeMixin],
  data() {
    return {
      platfrom: getPlatform(),
      siteCode: null,
      siteName: null,
      sheetCode: null,
      sheetDetail: {},
      siteManagerMobile: '',
      shopName: '',
      mobile: '',
      customerName: '',
      rechargeScene: 'qrCode', // qrCode 二维码充值，sms 短信充值
      loginStauts: true, // 是否登录
      marketingSite: false, // 市场部扫码进来的如果true只允许支付宝扫码去充值页，其他留在当前页
      query: null,
      showNotCommonAplayAccount: false,
      showSiteAplayAccountWalletOpen: false,
      showSiteAplayAccountWalletOpened: false,
      isHasOpen: true,
      showCycleQueryWallet: false,
      timeId: '',
      clockTimeCount: 59
    }
  },
  onLoad(query) {
    console.log('------scanCode0:', query)
    console.log('------scanCode1:', app.globalData.qrCode)
    console.log('------scanCode2:', app.globalData.query)
    console.log('------scanCode4:', ['shenzhou', 'sms', 'userRemindSms'].includes(app.globalData.query.source))
    console.log('------scanCode5:', this.isAlipay)
    if (app.globalData.query && app.globalData.query.source === 'zzt' && app.globalData.query.token) {
      const token = decodeURIComponent(app.globalData.query.token || '')
      app.globalData.query.token = token
      this.query = JSON.parse(JSON.stringify(app.globalData.query))
      this.query.sheetList = JSON.parse(app.globalData.query.sheetList || [])
      app.globalData.query = {}
      return
    }
    if (
      app.globalData.query &&
      ['shenzhou', 'sms', 'userRemindSms'].includes(app.globalData.query.source) &&
      app.globalData.query.custAccount &&
      app.globalData.query.siteCode
    ) {
      uni.setNavigationBarTitle({
        title: '开通钱包'
      })
      // 外链接进来 其他小程序进来
      console.log('------scanCode3:', app.globalData.query)
      this.query = JSON.parse(JSON.stringify(app.globalData.query))
      console.log('------00:', this.query)
      app.globalData.query = {}
      return
    }
    const qer = JSON.stringify(query)
    app.globalData.zcatTrack('面单充值分享二维码-扫码', '扫码进来总次数', qer)
    let q = ''

    // #ifdef  MP-WEIXIN
    if (query?.q) {
      q = decodeURIComponent(query.q) // 获取到二维码原始链接内容
      app.globalData.zcatTrack('面单充值分享二维码-扫码', '微信扫码进来总次数')
    }
    // #endif

    // #ifdef MP-ALIPAY
    if (app.globalData.qrCode) {
      // 支付宝扫码而来
      q = app.globalData.qrCode
      app.globalData.zcatTrack('面单充值分享二维码-扫码', '支付宝扫码进来总次数')
      const qrQuery = parseUrlParams(q)
      if (qrQuery && qrQuery.custAccount && qrQuery.siteCode && qrQuery.source) {
        uni.setNavigationBarTitle({
          title: '开通钱包'
        })
        // 外链接进来 其他小程序进来
        this.query = JSON.parse(JSON.stringify(qrQuery))
        app.globalData.query = {}
      }
    }

    const queryTest = my.getEnterOptionsSync()?.query
    if (queryTest?.siteCode && queryTest?.sheetCode) {
      app.globalData.zcatTrack('短链唤起支付宝小程序充值', '浏览')
      q = `https://yundadan-im-extend.zto.com/toMiniApp?siteCode=${queryTest.siteCode}&siteName=null&sheetCode=${queryTest.sheetCode}`
      this.rechargeScene = 'sms'
    }
    // #endif

    console.log('q', q)
    if (!q) {
      return
    }

    const siteCode = this.getQueryString('siteCode', q)
    const siteName = this.getQueryString('siteName', q)
    const sheetCode = this.getQueryString('sheetCode', q)
    const marketingSite = this.getQueryString('marketingSite', q)
    this.siteCode = siteCode
    this.siteName = siteName
    this.sheetCode = sheetCode
    this.marketingSite = marketingSite
    const objSite = {
      siteCode,
      siteName
    }
    // 存储网点信息
    this.SET_SITE_CHECKED_ACCOUNT(objSite)
  },
  onShow() {
    this.init()
  },
  onUnload() {
    clearInterval(this.timeId)
    this.timeId = null
  },
  methods: {
    ...mapMutations(['SET_SITE_CHECKED_ACCOUNT', 'SET_SHEET_CHECKED_ACCOUNT', 'SET_PAY_PRICE_SITE']),
    async init() {
      const loginRes = await this.$handleUserLogin(false)
      this.loginStauts = loginRes
      if (loginRes) {
        // 有面单账号需要校验面单账号，没有直接跳转过去充值
        // if (this.platfrom === 'weixin' && (this.marketingSite === true || this.marketingSite === 'true')) {
        //   showTip('请使用支付宝、中通快递APP扫码充值', '', 2000)
        //   return
        // }
        console.log('------init123:', this.query)
        if (this.query && this.query.source === 'zzt') {
          if (this.query.sheetList && this.query.sheetList.length > 10) {
            showTip('最多支持10个面单账号批量充值')
            return
          }
          if (this.query.sheetList && this.query.sheetList.length <= 0) {
            showTip('最少支持1个面单账号批量充值')
            return
          }
          this.handleZZKJump()
        } else if (this.query && ['shenzhou', 'sms', 'userRemindSms'].includes(this.query.source)) {
          console.log('------onShow11:')
          this.getAliWalletSignUrl()
        } else if (this.sheetCode) {
          try {
            await this.checkSheetCode()
            await this.getPrice()
          } catch (error) {}
        } else {
          app.globalData.zcatTrack('面单充值分享二维码-扫码', '网点码直接进入充值')
          uni.redirectTo({
            url: `/pages/buySheet/buySheet?from=scanCode&customer=2&rechargeScene=${this.rechargeScene}`
          })
        }
      } else {
        uni.showModal({
          title: '温馨提示',
          content: '登录后才可进行更多操作，请登录',
          cancelText: '暂不登录',
          confirmText: '立即登录',
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
              uni.navigateTo({
                url: '/pages/authorization/authorization'
              })
            }
          }
        })
      }
    },
    // 查询面单信息并存储下来
    async checkSheetCode() {
      try {
        const { status, message, result } = await getElectronicAccountDetailApi({
          sheetAccount: this.sheetCode,
          siteCode: this.siteCode
        })
        if (status && result) {
          console.log(result)
          this.sheetDetail = result
          this.siteManagerMobile = result.siteManagerMobile || ''
          this.shopName = result.shopName || ''
          this.mobile = result.mobilePhone || ''
          this.customerName = result.customerName || ''
          const objEleNo = {
            ...result,
            shopName: result.shopName,
            desc: result.desc,
            eleNo: result.electronicAccount,
            siteCode: result.siteCode,
            siteName: result.siteName
          }
          // 存储面单信息
          this.SET_SHEET_CHECKED_ACCOUNT(objEleNo)

          this.siteCode = result.siteCode
          this.siteName = result.siteName
          const objSite = {
            siteCode: result.siteCode,
            siteName: result.siteName
          }
          // 存储网点信息
          this.SET_SITE_CHECKED_ACCOUNT(objSite)
        } else {
          console.log(message)
        }
      } catch (error) {}
    },
    getQueryString(name, httpUrl) {
      const reg = new RegExp(`(^|&)${name}=([^&]*)(&|$)`, 'i')
      const r = httpUrl.split('?')[1].match(reg)
      console.log(r)
      if (r != null) {
        return decodeURI(r[2])
      }
      return null
    },
    // 跳转登录页面
    toLogin() {
      uni.navigateTo({
        url: '/pages/authorization/authorization'
      })
    },
    async handleZZKJump() {
      const that = this
      app.globalData.zcatTrack('面单充值分享二维码-掌中通', '落地页')
      try {
        console.log('------111:')
        await that.bindProxyEmp()
        app.globalData.zcatTrack('面单充值分享二维码-掌中通', '绑定账号')
        try {
          await that.querySheetDetail()
          console.log('-----33:', that.query.tempSheetList)
          console.log('-----330:', that.query.sheetList)
          if (
            that.query.tempSheetList &&
            that.query.sheetList &&
            that.query.tempSheetList.length === that.query.sheetList.length
          ) {
            console.log('-----331:')
            that.rechargeScene = 'proxy'
            try {
              await that.queryMulPrice()
              console.log('-----334:', that.query.priceArr)
              console.log('-----3345:', that.query.tempSheetList)
              let isEnable = true
              if (
                that.query.tempSheetList &&
                that.query.priceArr &&
                that.query.tempSheetList.length === that.query.priceArr.length
              ) {
                console.log('-----335:')
                const itemsCode = that.query.tempSheetList.filter(el => el.siteCode !== that.query.siteCode)
                console.log('-----336:', itemsCode)
                if (itemsCode && itemsCode.length > 0) {
                  isEnable = false
                  that.showFailTip()
                  return
                }
                console.log('-----3378:')
                const items = that.query.priceArr.filter(el => el.settlementMode !== 'spot')
                console.log('-----337:', items)
                if (items && items.length > 0) {
                  isEnable = false
                  that.showFailTip()
                  return
                }
                console.log('-----338:')

                const mulPayPrice = []
                for (let index = 0; index < that.query.priceArr.length; index++) {
                  const itemsd = that.query.priceArr[index]

                  if (!itemsd.payTypeList || itemsd.payTypeList.length <= 0) {
                    console.log('-----3381:')
                    isEnable = false
                    that.showFailTip()
                    break
                    // eslint-disable-next-line
                    return
                  }
                  // 批量选择面单时，需要校验下面单是否有支付宝进件信息
                  if (itemsd.payTypeList && itemsd.payTypeList.length > 0) {
                    console.log('-----3382:')
                    let isFlag = false
                    itemsd.payTypeList.forEach(subitem => {
                      if (subitem.payType === 7 && subitem.status === 'enable') {
                        isFlag = true
                      }
                    })
                    console.log('-----3382:', isFlag)
                    if (!isFlag) {
                      isEnable = false
                      that.showFailTip()
                      break
                      // eslint-disable-next-line
                      return
                    }
                  }

                  if (itemsd.contractSubject) {
                    console.log('-----339:')
                    const tempMulPayPrice = JSON.parse(JSON.stringify(mulPayPrice))
                    tempMulPayPrice.push(itemsd)
                    const isCommonMark = that.markAccountJudgeCommon(tempMulPayPrice)
                    if ((isCommonMark && isCommonMark.length) || mulPayPrice.length === 0) {
                      mulPayPrice.push(itemsd)
                    } else {
                      isEnable = false
                      if (mulPayPrice.length && !mulPayPrice[0].contractSubject) {
                        that.showFailTip()
                        break
                      } else {
                        that.showFailTip()
                        break
                      }
                      // eslint-disable-next-line
                      return
                    }
                  } else {
                    console.log('-----3391:')
                    // 要判断mulPayPrice中第一个或者没有选中时是非市场部面单
                    if (mulPayPrice.length && mulPayPrice[0].contractSubject) {
                      isEnable = false
                      that.showFailTip()
                      return
                    }
                    mulPayPrice.push(itemsd)
                  }
                }
                if (isEnable) {
                  that.steps()
                }
              } else {
                that.jumpSheetList()
              }
            } catch (error) {
              that.jumpSheetList()
            }
          } else {
            that.jumpSheetList()
          }
        } catch (error) {
          that.jumpSheetList()
        }
      } catch (error) {
        showTip(error.message || '网络异常，请稍后重试', '', 1500)
        app.globalData.zcatTrack('面单充值分享二维码-掌中通', '选择面单页')
        that.jumpSheetList()
      }
    },
    // 判断是否是同一市场部支付宝账号
    markAccountJudgeCommon(mulPayPrice) {
      const aliPayUserIdLists = mulPayPrice.map(item => item.aliPayUserIdList || [])
      const intersection = aliPayUserIdLists.reduce((acc, currentArray) => {
        return acc.filter(value => currentArray.includes(value))
      })
      return intersection
    },
    // 查询面单信息并存储下来
    bindProxyEmp() {
      return new Promise((resolve, reject) => {
        bindProxyEmpApi({
          token: this.query.token || null
        })
          .then(res => {
            console.log('-----22:', res)
            if (res && res.status) {
              resolve(res)
            } else {
              reject(res)
            }
          })
          .catch(err => {
            console.log('-----22err:', err)
            reject(err)
          })
      })
    },
    // 查询批量面单详情
    async querySheetDetail() {
      const that = this
      let sheetList = this.query.sheetList || []
      sheetList = sheetList.map(el => {
        return { sheetCode: el, siteCode: this.query.siteCode }
      })
      let flag = true
      for (let index = 0; index < sheetList.length; index++) {
        const element = sheetList[index]
        try {
          // eslint-disable-next-line
          const result = await that.getElectronicAccountDetail(element)
          Object.assign(element, {
            ...element,
            ...result,
            eleNo: result.electronicAccount
          })
        } catch (error) {
          flag = false
          that.showFailTip()
          break
        }
      }
      if (flag) {
        this.query.tempSheetList = sheetList
      }
    },
    getElectronicAccountDetail(row) {
      const postData = {
        sheetAccount: row.sheetCode,
        siteCode: row.siteCode,
        expressNo: 'ZTO'
        // rechargeScene: 'proxy'
      }
      return new Promise((resolve, reject) => {
        getElectronicAccountDetailApi(postData)
          .then(res => {
            if (res.status && res.result) {
              resolve(res.result)
              return
            }
            reject({ status: false, message: res.message })
          })
          .catch(err => {
            reject({ status: false, message: err.message })
          })
      })
    },
    showFailTip() {
      const that = this
      showTip(
        '所选面单中有线下结算、或未设置报价、或未开启自助充值、或未实名的面单，或不是同一个付款账号， 不可充值，请重新选择面单',
        '',
        2000
      )
      that.jumpSheetList()
    },
    jumpSheetList() {
      setTimeout(() => {
        uni.redirectTo({
          url: `/pages/buySheet/buySheet?from=scanCode&tabIndex=2`
        })
      }, 2000)
    },
    refreshWalletM() {
      const that = this
      console.log('refreshWalletM0:')
      wxLogin().then(async res => {
        const walletRes = await getAliWalletSignUrlApi({
          siteCode: that.query.siteCode,
          custAccount: that.query.custAccount,
          authCode: res.authCode
        })
        console.log('refreshWalletM1:', walletRes)
        if (walletRes && walletRes.result && walletRes.result.walletStatusOpened) {
          console.log('refreshWalletM2:')
          that.showNotCommonAplayAccount = false
          that.showSiteAplayAccountWalletOpened = true
          that.showCycleQueryWallet = false
          clearInterval(that.timeId)
          that.timeId = null
        }
      })
    },
    createCycleQueryWallet() {
      console.log('createCycleQueryWallet:')
      const that = this
      clearInterval(that.timeId)
      let time = 59
      this.clockTimeCount = time

      that.timeId = setImmediate(() => {
        that.refreshWalletM()
        time -= 1
        this.clockTimeCount = time
        if (this.clockTimeCount <= 0) {
          clearInterval(that.timeId)
          that.timeId = null
        }
      }, 1000)
    },
    getAliWalletSignUrl() {
      console.log('-----getAliWalletSignUrl0')
      const that = this
      if (that.showCycleQueryWallet) return
      that.showSiteAplayAccountWalletOpened = false
      that.showSiteAplayAccountWalletOpen = false
      that.showNotCommonAplayAccount = false
      uni.showLoading()
      // 判断是否开通钱包和代扣
      wxLogin().then(async res => {
        const walletRes = await getAliWalletSignUrlApi({
          siteCode: that.query.siteCode,
          custAccount: that.query.custAccount,
          authCode: res.authCode
        })
        uni.hideLoading()
        console.log('---getAliWalletSignUrl11:', walletRes)
        if (walletRes.result) {
          console.log('---getAliWalletSignUrl1')
          // this.authCode = res.authCode
          const checked = await that.walletCheck(walletRes)
          if (!checked) {
            console.log('---getAliWalletSignUrl6')
            that.showNotCommonAplayAccount = false
            that.isHasOpen = false
            uni.hideLoading()
            return
          }
          console.log('---getAliWalletSignUrl7')
          that.showNotCommonAplayAccount = false
          that.showSiteAplayAccountWalletOpened = true
          // if (that.isHasOpen) {
          //   that.showSiteAplayAccountWalletOpened = true
          //   that.showSiteAplayAccountWalletOpen = false
          // } else {
          //   that.showSiteAplayAccountWalletOpened = false
          //   that.showSiteAplayAccountWalletOpen = true
          // }
        } else {
          // if (walletRes.statusCode === 132 || walletRes.statusCode === '132') {
          //   that.showNotCommonAplayAccount = true
          //   return
          // }
          that.showSiteAplayAccountWalletOpen = false
          that.showSiteAplayAccountWalletOpened = false
          that.showNotCommonAplayAccount = true
          showTip(walletRes.message || '网络错误，请刷新重试', '', 2000)
        }
      })
    },
    // 验证支付宝钱包和代扣状态，并跳转
    walletCheck(walletRes) {
      let checked = true
      if (!walletRes.result.walletStatusOpened) {
        console.log('---getAliWalletSignUrl3', walletRes)
        checked = false
        if (walletRes.result.walletStatus === '01') {
          // 未开通钱包 && 未开通代扣
          this.toSceneWallet(walletRes)
        } else if (walletRes.result.walletStatus === '02') {
          // 已开通钱包 && 未开通代扣、 未开通钱包 &&  已开通代扣（非常规场景）
          this.toPaySignCenter(walletRes)
        } else if (walletRes.result.walletStatus === '03') {
          this.showCycleQueryWallet = true
        }
      }
      return checked
    },
    // 跳转场景钱包端签约页面
    toSceneWallet(walletRes) {
      console.log('-----toSceneWallet:', walletRes.result.walletSignUrl)
      // returnUrl: walletRes.result.walletBindToken
      // 跳转场景钱包端签约页面
      SceneWallet.goToSign({
        bizScene: 'INNER_SCENE_WALLET',
        bindToken: walletRes.result.walletSignUrl
      })
    },
    // 跳转代扣签约页面
    toPaySignCenter(walletRes) {
      // returnUrl: walletRes.result.withHoldSignUrl
      // my.alert({
      //   title: 'success',
      //   content: JSON.stringify(result)
      // })
      console.log('----toPaySignCenter:', walletRes)
      const that = this
      my.paySignCenter({
        signStr: walletRes.result.walletSignUrl,
        success: result => {
          switch (result.resultStatus) {
            case '7000':
              showTip('开通成功！', '', 2000)
              that.showCycleQueryWallet = true
              that.createCycleQueryWallet()
              break
            case '6001':
            case '6002':
            case '7002':
              showTip('开通失败，请重试！', '', 2000)
              break
          }
        },
        fail: err => {
          that.createCycleQueryWallet()
          showTip('开通失败，请重试！', '', 2000)
        }
      })
    }
  }
}
</script>
<style lang="scss">
.loadingwrap {
  width: 100%;
  .refreshWallet {
    width: 200rpx;
    height: 80rpx;
    line-height: 80rpx;
    color: #fff;
    font-weight: 500;
    border-radius: 44rpx;
    background: #006aff;
    margin: 0 auto;
    text-align: center;
    margin-top: 16rpx;
  }
  .loading {
    // position: absolute;
    // left: 50%;
    // top: 50%;
    // transform: translate(-50%, -50%);
    padding-top: 204rpx;
    image {
      display: block;
      width: 320rpx;
      height: 320rpx;
      margin: 0 auto;
    }
    .loadingtext {
      width: 686rpx;
      font-size: 28rpx;
      font-weight: normal;
      line-height: 46rpx;
      text-align: center;
      color: #1f2835;
      margin: 0 auto;
    }
  }
  .login {
    padding-top: 204rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
    .login-img {
      width: 220rpx;
      height: 220rpx;
    }
    .login-txt {
      margin-top: 32rpx;
      text-align: center;
      font-size: 28rpx;
    }
    .login-txt-two {
      margin-top: 10rpx;
      text-align: center;
      font-size: 28rpx;
    }
    .login-btn {
      width: 250rpx;
      height: 88rpx;
      box-sizing: border-box;
      border-radius: 44rpx;
      background: #006aff;
      margin-top: 48rpx;
      text-align: center;
      line-height: 88rpx;
      color: #fff;
      font-size: 32rpx;
      font-weight: 500;
    }
  }
}
</style>
