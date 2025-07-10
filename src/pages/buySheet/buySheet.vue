<template>
  <view class="query" :class="isActivityWitch && mfaGrayV3 && isWeiXin ? 'query-banner' : ''">
    <search-tabs
      ref="searchTabs"
      v-model="objModel"
      @openSite="openSite"
      @toBuySheetHistory="toBuySheetHistory"
      @focusInput="focusInput"
      @focusProxyInput="focusProxyInput"
      @blurInput="blurInput"
      @input="changeModel"
      @selectChannel="selectChannel"
      @openAccount="openAccount"
    ></search-tabs>
    <zto-year-activity-banner
      v-if="objModel.currentIndex === 0 && isActivityWitch && mfaGrayV3 && isWeiXin"
      ref="ztoAcBanner"
      :pro="pageName"
      :isVisible="isActivityWitch"
      :mfaGrayV3="mfaGrayV3"
      :class="objModel.keyword ? 'yearActivityBanner-key' : 'yearActivityBanner'"
      @closed="closedBanner"
      @goLottery="goLottery"
    ></zto-year-activity-banner>
    <mescroll-uni
      ref="mescrollRef"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="topH"
      :safearea="false"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <sheet-list
        ref="sheetList"
        :dataType="dataType"
        :sheetList="sheetList"
        :tabIndex="objModel.currentIndex"
        :firstLoad="firstLoad"
        :notMore="notMore"
        @checkSheetOther="checkSheetOther"
        @clickProxyItem="clickProxyItem"
        @refresh="refresh"
      ></sheet-list>
    </mescroll-uni>
    <view
      v-if="
        !loginStauts ||
          (firstLoad === false &&
            dataType === 'user' &&
            Number(sheetList.length) === 0 &&
            (objModel.currentIndex == 0 || objModel.currentIndex == 1))
      "
      class="result-empty"
    >
      <guide-con-other ref="guideConOther"></guide-con-other>
    </view>
    <footer-count-steps
      v-if="isShowFooterCount"
      ref="footerCountSteps"
      :selectMulList="selectMulList"
      @confirmSteps="confirmSteps"
      @steps="steps"
    ></footer-count-steps>
    <!-- 手机号验证 -->
    <mobile-verification
      ref="mobilePopup"
      :type="verifyType"
      :item="sheetItem"
      @success="sheetCheckSuccess"
    ></mobile-verification>
    <!-- 提示类弹窗 -->
    <hint-dialog
      ref="hintDialog"
      :title="title"
      :contentType="contentType"
      :content="content"
      :telPhoneContent="telPhoneContent"
      :btnList="btnList"
      :imgUrl="imgUrl"
      :imgWidth="imgWidth"
      :imgHeight="imgHeight"
      @toRealName="toRealName"
      @reminderSite="reminderSite"
      @contactSite="contactSite"
      @cancel="cancel"
    ></hint-dialog>
    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="itemList"
      :mask-closable="maskClosable"
      :color="color"
      :size="size"
      :is-cancel="isCancel"
      @click="itemClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
    <confirm-select-elect
      ref="confirmSelectElect"
      :selectList="selectMulList"
      :btnList="buttonList"
      @regainSelectSheet="regainSelectSheet"
      @concelSelectedElect="concelSelectedElect"
      @confirmSelectedElect="confirmSelectedElect"
    ></confirm-select-elect>
    <zto-dialog
      ref="dialogPayType"
      :title="titleTips"
      :content="contentTips"
      :contPosition="'left'"
      :maskClick="true"
      :btnList="payTypeBtnList"
      @cancel="payTypeBtnConcel"
    >
    </zto-dialog>
    <!-- 手机查面单号 - 选择弹窗 -->
    <site-list-by-mobile
      ref="siteListPopup"
      :siteList="siteListByMobile"
      :siteChecked="objModel.siteChecked"
      :pageIndex="sitePageIndex"
      :pageSize="sitePageSize"
      :pageTotal="sitePageTotal"
      :notMore="siteNotMore"
      @changeChoice="changeChoice"
      @searchSiteNext="searchSiteNext"
      @handleSearch="searchSheetByMobile"
    ></site-list-by-mobile>
    <!-- 登录提示 -->
    <login-hint :pro="pageName" :loginStauts="loginStauts"></login-hint>
    <view
      class="tui-dropdownlist-mask"
      :class="[objModel.selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { PAY_TYPE } from '@/constants/constants'
import { showTip } from '@/utils/util'
import mobileVerification from './components/mobileVerification'
import hintDialog from './components/hintDialog'
import searchTabs from './components/searchTabs'
import sheetList from './components/sheetList'
import loginHint from './components/loginHint'
import guideConOther from './components/guideConOther'
import footerCountSteps from './components/footerCountSteps'
import confirmSelectElect from './components/confirmSelectElect'
import siteListByMobile from './components/siteListByMobile'
import priceHint from '@/utils/mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'
import {
  getPayPrice,
  pageSiteInfoApi,
  checkDisplayProxyApi,
  listProxyEmpApi,
  pageBranchCustomerApi
} from '@/api/buySheet/buySheet'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'
import { queryRechargeElectronicAccountListApi } from '@/api/sheetRecharge/index'
import { getPlatform } from '@/utils/compatible'

const app = getApp()
export default {
  components: {
    searchTabs,
    MescrollUni,
    mobileVerification,
    hintDialog,
    sheetList,
    loginHint,
    guideConOther,
    footerCountSteps,
    confirmSelectElect,
    siteListByMobile
  },
  mixins: [priceHint, yearActivitySwitch],
  data() {
    return {
      pageName: 'buySheet',
      platfrom: getPlatform(),
      dataType: 'user', // 数据源：用户绑定的面单 or 关键字搜索的面单
      objModel: {
        pro: 'buySheet',
        isFocus: false,
        isProxyFocus: false,

        keyword: '', // 输入的关键字
        proxyKeyword: '', // 输入的关键字

        currentIndex: 0, // tab 存在值
        selectH: 0,

        showMul: true,
        showProxyCustomer: false,

        siteChecked: {},
        accountChecked: {},
        channelArr: [],
        coordinate: {}
      },
      sheetList: [],
      sheetItem: {}, // 需要验证的面单信息
      oldScrollTop: 0,
      scrollTop: 0, // 滚动条位置
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 20, // 每页数据量
      notMore: false, // 没有更多数据
      firstLoad: true, // 页面首次加载（首次加载不展示 - 没有更多数据）
      checkSheetSwitch: true, // 面单选择防抖开关
      timeId: null,
      verifyType: 'sheet',
      loginStauts: true, // 是否登录
      isFirstLoad: true,

      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '', // 没有更多数据的提示文本
        page: { num: 0, size: 20 }, // 默认值
        noMoreSize: 8, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局
        bgColor: '#f5f8fc',
        textColor: '#333',
        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false,
        bgColor: '#f5f8fc',
        textColor: '#333'
      },
      isBottom: 0,
      selectMulList: [],
      buttonList: [
        {
          name: '继续选择面单',
          event: 'concelSelectedElect'
        },
        {
          name: '下一步',
          event: 'confirmSelectedElect',
          active: true
        }
      ],
      payTypeBtnList: [{ text: '我知道了', event: 'cancel' }],
      mulPayPrice: [],
      mulSheetArr: [],
      titleTips: '温馨提示',
      contentTips: '与已选面单结算方式不同，无法同批次充值',
      topH: 206,

      siteListByMobile: [], // 面单列表 - 手机号查单
      sitePageTotal: 0, // 总页数
      sitePageIndex: 1, // 当前页码
      sitePageSize: 20, // 每页数据量
      siteNotMore: false, // 没有更多数据
      options: {},
      isCheckDisplayProxy: false,
      validateMarketingContractSubject: false // 市场部检验灰度
      // isNoticeOpen: false,
      // tipText: '代客户充值仅支持【分润】面单，其他面单请在普通充值/批量充值中充值'
      // customList: []
    }
  },
  computed: {
    ...mapState({
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的合作网点
    }),
    isShowFooterCount() {
      const { objModel } = this
      return objModel.currentIndex === 1
    },
    isWeiXin() {
      return this.platfrom === 'weixin'
    },
    isAlipay() {
      return this.platfrom === 'alipay'
    }
  },
  watch: {
    isShowFooterCount(newVal) {
      this.isBottom = newVal ? 112 : 0
    },
    'objModel.keyword': {
      immediate: true,
      handler(val) {
        if (val) {
          if (!this.isFirstLoad) {
            this.$nextTick(() => {
              if (this.mfaGray && this.isActivityWitch) {
                this.topH = 491
              } else {
                this.topH = 313
              }
            })
          }
        } else if (!this.isFirstLoad) {
          this.$nextTick(() => {
            if (this.mfaGray && this.isActivityWitch) {
              this.topH = 428
            } else {
              this.topH = 206
            }
          })
        }
      }
    },
    'objModel.siteChecked': {
      immediate: true,
      handler(val) {
        if (this.loginStauts && !this.isFirstLoad) {
          this.mescroll && this.mescroll.scrollTo(0)
          this.mescroll && this.mescroll.triggerDownScroll()
        }
      }
    },
    'objModel.accountChecked': {
      immediate: true,
      handler(val) {
        if (this.loginStauts && !this.isFirstLoad) {
          this.mescroll && this.mescroll.scrollTo(0)
          this.mescroll && this.mescroll.triggerDownScroll()
        }
      }
    }
  },
  onLoad(options) {
    console.log('options0:', options)
    this.options = options
    if (options.keyword) {
      this.objModel.keyword = options.keyword
      this.dataType = 'query'
    }
  },
  async onShow() {
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes && this.isFirstLoad) {
      this.validateMarketingContractSubject = app?.globalData?.store?.getters?.grayMap?.validateMarketingContractSubject
      await this.checkDisplayProxy()
      await this.getActivityBase()
      await this.listProxyEmp()
      if (this.platfrom === 'alipay') {
        this.isActivityWitch = false
      }
      if (this.platfrom === 'weixin') {
        if (this.objModel.keyword) {
          this.$nextTick(() => {
            if (this.mfaGray && this.isActivityWitch) {
              this.topH = 491
            } else {
              this.topH = 313
            }
          })
        } else {
          this.$nextTick(() => {
            if (this.mfaGray && this.isActivityWitch) {
              this.topH = 414
            } else {
              this.topH = 206
            }
          })
        }
      }

      uni.showLoading()
      // this.$set(
      //   this.objModel,
      //   'showMul',
      //   app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.batchRecharge
      // )
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
      // this.searchSheetByMobile('start', '')
      // this.isNoticeOpen = uni.getStorageSync('noticeOpen') === false || true
      this.isFirstLoad = false
    }
    this.loginStauts = loginRes
  },
  beforeDestroy() {
    clearTimeout(this.timeId)
  },
  methods: {
    ...mapMutations([
      'SET_SITE_CHECKED_ACCOUNT',
      'SET_SHEET_CHECKED_ACCOUNT',
      'SET_PAY_PRICE_SITE',
      'SET_MUL_SHEET_CHECKED_ACCOUNT',
      'SET_MUL_PAY_PRICE_SITE'
    ]),
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageIndex = page.num
      this.pageSize = page.size
      if (this.objModel.currentIndex === 0 || this.objModel.currentIndex === 1) {
        this.getUserBindList()
      } else {
        if (this.pageIndex === 1) {
          this.sheetList = []
        }
        this.getUserCustomList()
      }
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    async checkSheetOther(item, index) {
      const that = this
      if (item.tabIndex === 0) {
        try {
          if (!that.checkSheetSwitch) {
            return
          }
          that.checkSheetSwitch = false
          uni.showLoading()
          // 触发获取报价
          const res = await that.getPrice(item)
          that.checkSheetSwitch = true
          uni.hideLoading()
          if (res && res.status) {
            const result = res.result ? res.result : {}
            if (this.isWeiXin && result.salesmanName) {
              this.showWeixinNotSupport()
              return
            }
            if (
              (result.settlementMode === PAY_TYPE.OFFLINEMONTHLY && (result.unitPrice || result.unitPrice === 0)) ||
              (result.settlementMode === PAY_TYPE.SPOT && result.unitPrice)
            ) {
              // 储存选中面单
              this.SET_SHEET_CHECKED_ACCOUNT(item)
              // mock
              // result.payTypeList[0].extend = { aliPayHeadquartersWalletOpen: true }
              // result.siteRechargeMode = 1
              // // result.maxBuyCount = 8010
              // result.siteAmount = 50
              // result.supportHeadquartersRecharge = true
              // result.overdraftSiteAmount = false
              // 储存报价数据
              this.SET_PAY_PRICE_SITE(result)
              uni.navigateTo({
                url: `${this.$urls.CREATEORDER}?from=${this.pageName}`
              })
            }
          } else {
            if (res.statusCode === 116) {
              that.verifyType = 'sheet'
              that.sheetItem = item
            } else if ((res.statusCode === 210 || res.statusCode === 214) && this.isWeiXin) {
              this.showWeixinNotSupport()
              return
            }

            // 处理错误code弹窗（方法在mixins:priceHint）
            that.openDialog(res.statusCode, item, true, res.message)
          }
        } catch (error) {}
      } else if (item.tabIndex === 1) {
        if (!item.isSelect && this.selectMulList.length >= 10) {
          showTip('最多支持10个面单账号批量充值')
          return
        }
        if (!item.isSelect) {
          // 未选中的面单点击请求报价
          that.mulSheethandlePrice(item, index)
        } else {
          // 已选中的面单从报价数组中去除当前点击面单的报价信息
          const idex = that.mulPayPrice.findIndex(el => el.eleShopAndSiteName === item.eleShopAndSiteName)
          if (idex >= 0) {
            that.mulPayPrice.splice(idex, 1)
          }
          // 已选中的面单从选中存储数组中去除
          that.checkoutMulSheet(item, index)
        }
      }
    },
    // 未选中的面单点击核对报价 核对一致装进数组，不一致弹窗提示
    async mulSheethandlePrice(item, index) {
      try {
        const that = this
        // 校验报价
        if (!that.checkSheetSwitch) {
          return
        }
        that.checkSheetSwitch = false
        uni.showLoading()
        // 触发获取报价
        const res = await that.getPrice(item)
        that.checkSheetSwitch = true
        uni.hideLoading()
        if (res && res.status) {
          const result = res.result ? res.result : {}
          if (this.isWeiXin && result.salesmanName) {
            this.showWeixinNotSupport()
            return
          }
          if (
            (result.settlementMode === PAY_TYPE.OFFLINEMONTHLY && (result.unitPrice || result.unitPrice === 0)) ||
            (result.settlementMode === PAY_TYPE.SPOT && result.unitPrice)
          ) {
            let isSame = true
            let isSameSite = true
            that.mulPayPrice.forEach(element => {
              if (element.settlementMode !== result.settlementMode) {
                isSame = false
              }
              if (element.siteCode !== item.siteCode) {
                isSameSite = false
              }
            })
            console.log('------isSameSite:', isSameSite)
            if (result.settlementMode === PAY_TYPE.OFFLINEMONTHLY && isSame && isSameSite) {
              that.handlerMulPayPriceAndSheet(result, index, item)
            } else if (result.settlementMode === PAY_TYPE.SPOT && isSame && isSameSite) {
              // 批量选择面单时，需要校验下面单是否有支付宝进件信息
              if (this.isAlipay && result.payTypeList) {
                let tips = ''
                let tipsCode = ''
                result.payTypeList.forEach(subitem => {
                  if (subitem.payType === 7 && subitem.status !== 'enable') {
                    if (subitem.status === 'siteNoAccount') {
                      tips = subitem.tip
                      tipsCode = 10000
                    } else if (subitem.status === 'salesmanNoAccount') {
                      tips = subitem.tip
                      tips = ''
                      tipsCode = 10001
                    } else {
                      tips = subitem.tip
                      tipsCode = 10002
                    }
                  }
                })
                if ([10000, 10001].includes(tipsCode)) {
                  that.openDialog(tipsCode, item, true)
                  return
                }
                if ([10002].includes(tipsCode)) {
                  showTip(tips || '所选面单无法充值')
                  return
                }
              }
              // 如果充值类型相同 再判断是否是市场部合同经络面单
              if (result.contractSubject) {
                const mulPayPrice = JSON.parse(JSON.stringify(that.mulPayPrice))
                mulPayPrice.push(result)
                if (that.validateMarketingContractSubject) {
                  const isCommonGlag = that.marketMainJudgeCommon(mulPayPrice)
                  if (isCommonGlag || that.mulPayPrice.length === 0) {
                    // 月结/现结 都是市场部的并且至少有一个相同的支付宝账号 or 之前没有选中第一次添加市场部
                    that.handlerMulPayPriceAndSheet(result, index, item)
                  } else {
                    if (mulPayPrice.length && mulPayPrice.find(el => !el.contractSubject)) {
                      that.titleTips = '市场部账号与普通电子面单'
                      that.contentTips = '批量充值仅支持同类型的面单进行充值，该面单与已选面单类型不同，无法同批次充值'
                    } else {
                      that.titleTips = '温馨提示'
                      that.contentTips = '与已选面单主体不一致，无法同批次充值'
                    }
                    // 弹窗提示
                    that.$refs.dialogPayType.open()
                  }
                } else {
                  const isCommonMark = that.markAccountJudgeCommon(mulPayPrice)
                  if ((isCommonMark && isCommonMark.length) || that.mulPayPrice.length === 0) {
                    // 月结/现结 都是市场部的并且至少有一个相同的支付宝账号 or 之前没有选中第一次添加市场部
                    that.handlerMulPayPriceAndSheet(result, index, item)
                  } else {
                    if (that.mulPayPrice.length && !that.mulPayPrice[0].contractSubject) {
                      that.titleTips = '市场部账号与普通电子面单'
                      that.contentTips = '批量充值仅支持同类型的面单进行充值，该面单与已选面单类型不同，无法同批次充值'
                    } else {
                      that.titleTips = '温馨提示'
                      that.contentTips = '与已选面单支付宝付款账号不同，无法同批次充值'
                    }
                    // 弹窗提示
                    that.$refs.dialogPayType.open()
                  }
                }
              } else {
                // 要判断mulPayPrice中第一个或者没有选中时是非市场部面单
                if (that.mulPayPrice.length && that.mulPayPrice[0].contractSubject) {
                  that.titleTips = '市场部账号与普通电子面单'
                  that.contentTips = '批量充值仅支持同类型的面单进行充值，该面单与已选面单类型不同，无法同批次充值'
                  // 弹窗提示
                  that.$refs.dialogPayType.open()
                  return
                }
                that.handlerMulPayPriceAndSheet(result, index, item)
              }
            }
            if (!isSameSite) {
              that.titleTips = '温馨提示'
              that.contentTips = '与已选面单所属网点不同，无法同批次充值'
              // 弹窗提示
              this.$refs.dialogPayType.open()
              return
            }
            if (!isSame) {
              that.titleTips = '温馨提示'
              that.contentTips = '与已选面单结算方式不同，无法同批次充值'
              // 弹窗提示
              this.$refs.dialogPayType.open()
              return
            }
          }
        } else {
          if (res.statusCode === 116) {
            that.verifyType = 'sheet'
            that.sheetItem = item
          } else if ((res.statusCode === 210 || res.statusCode === 214) && this.isWeiXin) {
            this.showWeixinNotSupport()
            return
          }
          // 处理错误code弹窗（方法在mixins:priceHint）
          that.openDialog(res.statusCode, item, true, res.message)
        }
      } catch (error) {
        showTip('网络异常，请稍后重试')
      }
    },
    // 处理eleShopAndSiteName、mulPayPrice、sheetList
    handlerMulPayPriceAndSheet(result, index, item) {
      const that = this
      result.eleShopAndSiteName = [item.shopName, item.siteName, item.eleNo].filter(el => !!el).join('-')
      result.siteCode = item.siteCode
      result.eleNo = item.eleNo
      result.shopName = item.shopName
      // mock
      // if (index === 0) {
      //   result.payTypeList[0].extend = { aliPayHeadquartersWalletOpen: true }
      //   result.siteRechargeMode = 2
      //   result.supportHeadquartersRecharge = true
      //   result.overdraftSiteAmount = false
      // } else if (index === 1) {
      //   result.payTypeList[0].extend = { aliPayHeadquartersWalletOpen: true }
      //   result.siteRechargeMode = 1
      //   result.supportHeadquartersRecharge = true
      //   result.overdraftSiteAmount = false
      // } else if (index === 2) {
      //   result.payTypeList[0].extend = { aliPayHeadquartersWalletOpen: true }
      //   result.siteRechargeMode = -1
      //   result.supportHeadquartersRecharge = true
      //   result.overdraftSiteAmount = false
      // }
      // 未选中的面单点击储存报价数据
      const idex = this.mulPayPrice.findIndex(el => el.eleShopAndSiteName === result.eleShopAndSiteName)
      if (idex < 0) {
        that.mulPayPrice.push(result)
      }

      that.sheetList.forEach((subitem, idex) => {
        if (idex === index) {
          Object.assign(subitem, {
            ...subitem,
            ...result,
            contractSubject: result.contractSubject || false,
            settlementMode: result.settlementMode,
            unitPrice: result.unitPrice,
            numText: '',
            maxBuyCount: result.maxBuyCount,
            minBuyCount: result.minBuyCount,
            errorTips: '',
            maxAvailableStock: result.maxAvailableStock,
            siteRechargeMode: result.siteRechargeMode,
            supportHeadquartersRecharge: result.supportHeadquartersRecharge
          })
        }
      })

      // 未选中的面单点击储存到选中数组中
      that.checkoutMulSheet(item, index)
    },
    checkoutMulSheet(item, index) {
      this.$set(this.sheetList[index], 'isSelect', !item.isSelect)
      this.sheetList.forEach(element => {
        const idex = this.selectMulList.findIndex(subitem => element.eleShopAndSiteName === subitem.eleShopAndSiteName)
        if (idex >= 0) {
          if (!element.isSelect) {
            this.selectMulList.splice(idex, 1)
          }
        } else if (idex < 0 && element.isSelect) {
          this.selectMulList.push(element)
        }
      })
      this.selectMulList = this.removeDuplicate(this.selectMulList)
    },
    // 判断是否是同一市场部支付宝账号
    markAccountJudgeCommon(mulPayPrice) {
      const aliPayUserIdLists = mulPayPrice.map(item => item.aliPayUserIdList || [])
      const intersection = aliPayUserIdLists.reduce((acc, currentArray) => {
        return acc.filter(value => currentArray.includes(value))
      })
      return intersection
    },
    // 判断校验合同主体是否一致
    marketMainJudgeCommon(mulPayPrice) {
      const isFlag = mulPayPrice.find(el => !el.contractSubject)
      if (isFlag) {
        return false
      }
      const contractSubjectLists = mulPayPrice.map(item => item.contractSubjectList || [])
      // 先对第一个子数组排序，作为基准
      const sortedFirst = [...contractSubjectLists[0]].sort()
      // 检查所有子数组排序后是否与基准一致
      const isAllSameElements = contractSubjectLists.every(subArr => {
        const sortedSub = [...subArr].sort()
        return JSON.stringify(sortedSub) === JSON.stringify(sortedFirst)
      })
      return isAllSameElements
    },
    // 深度比较两个对象是否相同（顺序无关）
    deepEqualObjects(obj1, obj2) {
      const keys1 = Object.keys(obj1)
      const keys2 = Object.keys(obj2)
      if (keys1.length !== keys2.length) return false
      return keys1.every(key => obj1[key] === obj2[key])
    },
    // 检查两个子数组是否相同（顺序无关）
    areSubArraysEqual(subArr1, subArr2) {
      if (subArr1.length !== subArr2.length) return false
      // 检查 subArr1 的每个对象是否能在 subArr2 中找到
      return subArr1.every(obj1 => subArr2.some(obj2 => deepEqualObjects(obj1, obj2)))
    },
    // 检查所有子数组是否相同
    areAllSubArraysEqual(arr) {
      if (arr.length <= 1) return true
      const first = arr[0]
      return arr.every(subArr => areSubArraysEqual(subArr, first))
    },
    // 获取报价
    getPrice(sheet) {
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode
      }
      return new Promise((resolve, reject) => {
        getPayPrice(params)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    focusInput(val) {
      this.$set(this.objModel, 'isFocus', val)
      this.hideDropdownList()
    },
    focusProxyInput(val) {
      this.$set(this.objModel, 'isProxyFocus', val)
      this.hideDropdownList()
    },
    blurInput(data) {
      this.updateModel(data)
    },
    updateModel(data) {
      const objModel = {
        ...this.objModel,
        ...data
      }
      this.$nextTick(() => {
        this.objModel = JSON.parse(JSON.stringify(objModel))
      })
    },
    changeModel(data) {
      this.updateModel(data)
      this.refresh()
    },
    // 获取用户最近充值过的、已绑定电子面单
    async getUserBindList() {
      const that = this

      if (that.pageIndex === 1) {
        // uni.showLoading()
        that.firstLoad = true
        that.notMore = false
        if (that.objModel.currentIndex !== 1) {
          that.selectMulList = []
          that.mulPayPrice = []
        }
      }
      const params = {
        keyword: that.objModel.keyword || '',
        siteCode: that.objModel?.siteChecked?.siteCode || '',
        current: that.pageIndex,
        pageSize: that.pageSize
      }

      const res = await queryRechargeElectronicAccountListApi(params)

      if (res.status) {
        let list = res.list && res.list.length ? res.list : []
        let content = that.sheetList
        if (that.pageIndex === 1) {
          content = []
        }
        list = list.map((element, indeas) => {
          const platformLogo = that.getPlatformLogo(element.eleSheetType)
          element.shopAndSiteName = `${element.shopName || ''}-${element.siteName || ''}`
          element.eleShopAndSiteName = [element.shopName, element.siteName, element.eleNo].filter(el => !!el).join('-')
          const idex = this.selectMulList.findIndex(
            subitem => element.eleShopAndSiteName === subitem.eleShopAndSiteName
          )
          if (idex >= 0) {
            element.isSelect = true
          } else {
            element.isSelect = false
          }
          that.getHightLightWord(element)
          return {
            ...element,
            platformLogo,
            tabIndex: that.objModel.currentIndex
          }
        })
        const totalPage = Math.ceil(res.total / that.pageSize)
        setTimeout(() => {
          uni.hideLoading()
          that.firstLoad = false
          if (totalPage <= that.pageIndex) {
            that.notMore = true
          }
          that.sheetList = content.concat(list)
          that.mescroll.endByPage(that.pageSize, totalPage)
        }, 200)
      } else {
        uni.hideLoading()
        that.firstLoad = false
        that.mescroll.endByPage(0, 0)
        if (res.statusCode === 116) {
          that.sheetItem = {
            mobilePhone: that.objModel.keyword
          }
          that.verifyType = 'mobile'
          that.$set(that.objModel, 'isFocus', false)
          uni.hideKeyboard()
          that.$nextTick(() => {
            that.$refs.mobilePopup.open()
          })
          return
        }
        if (res.statusCode === 'S208' || res.statusCode === 'S209') {
          return
        }
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 设置高亮字部分
    getHightLightWord(element) {
      const that = this
      const subShopIdex = element.shopName.indexOf(that.objModel.keyword)

      let shopOne = ''
      let shopTwo = ''
      let shopThree = ''
      if (element.shopName && subShopIdex >= 0) {
        shopOne = element.shopName.slice(0, subShopIdex) || ''
        shopTwo = element.shopName.slice(subShopIdex, subShopIdex + that.objModel?.keyword?.length) || ''
        shopThree = element.shopName.slice(subShopIdex + that.objModel?.keyword?.length, element.shopName.length) || ''
      } else {
        shopOne = ''
        shopTwo = ''
        shopThree = element.shopName || ''
      }

      const subEleIdex = element.eleNo.indexOf(that.objModel.keyword)
      let eleOne = ''
      let eleTwo = ''
      let eleThree = ''
      if (element.eleNo && subEleIdex >= 0) {
        eleOne = element.eleNo.slice(0, subEleIdex) || ''
        eleTwo = element.eleNo.slice(subEleIdex, subEleIdex + that.objModel?.keyword?.length) || ''
        eleThree = element.eleNo.slice(subEleIdex + that.objModel?.keyword?.length, element.eleNo.length) || ''
      } else {
        eleOne = ''
        eleTwo = ''
        eleThree = element.eleNo || ''
      }
      let isHightSite = false
      if (that.objModel?.siteChecked?.siteCode === element.siteCode) {
        isHightSite = true
      }
      element.shopOne = shopOne
      element.shopTwo = shopTwo
      element.shopThree = shopThree
      element.eleOne = eleOne
      element.eleTwo = eleTwo
      element.eleThree = eleThree
      element.isHightSite = isHightSite
    },
    getCustomHightLightWord(element) {
      const that = this
      if (element.crmCustomerName) {
        element.head = element.crmCustomerName.slice(0, 1) || ''
      }

      const subCustomIdex = element.crmCustomerName.indexOf(that.objModel.proxyKeyword)
      let nameOne = ''
      let nameTwo = ''
      let nameThree = ''
      if (element.crmCustomerName && subCustomIdex >= 0) {
        nameOne = element.crmCustomerName.slice(0, subCustomIdex) || ''
        nameTwo =
          element.crmCustomerName.slice(subCustomIdex, subCustomIdex + that.objModel?.proxyKeyword?.length) || ''
        nameThree =
          element.crmCustomerName.slice(
            subCustomIdex + that.objModel?.proxyKeyword?.length,
            element.crmCustomerName.length
          ) || ''
      } else {
        nameOne = ''
        nameTwo = ''
        nameThree = element.crmCustomerName || ''
      }
      element.nameOne = nameOne
      element.nameTwo = nameTwo
      element.nameThree = nameThree
    },
    // 获取用户绑定授权的的业务员工号所绑的客户列表
    async getUserCustomList() {
      const that = this

      if (that.pageIndex === 1) {
        // uni.showLoading()
        that.firstLoad = true
        that.notMore = false
        if (that.objModel.currentIndex !== 1) {
          that.selectMulList = []
          that.mulPayPrice = []
        }
      }
      const params = {
        keyword: that.objModel.proxyKeyword || '',
        empCode: that.objModel?.accountChecked?.empCode || '',
        current: that.pageIndex,
        pageSize: that.pageSize
      }

      const res = await pageBranchCustomerApi(params)

      if (res.status) {
        let list = res.list && res.list.length ? res.list : []
        let content = that.sheetList
        if (that.pageIndex === 1) {
          content = []
        }
        list = list.map((element, indeas) => {
          // if (indeas === 0) {
          //   element.crmCustomerName =
          //     '杨晓慧说的是否对对方的方法地方风风光光风复古风格发广告发广告风风光光法国过分过分过分过分'
          // } else {
          //   element.crmCustomerName = '杨晓慧说的是否对对方的'
          // }

          that.getCustomHightLightWord(element)
          return {
            ...element,
            tabIndex: that.objModel.currentIndex
          }
        })
        const totalPage = Math.ceil(res.total / that.pageSize)
        setTimeout(() => {
          uni.hideLoading()
          that.firstLoad = false
          if (totalPage <= that.pageIndex) {
            that.notMore = true
          }
          // that.customList = content.concat(list)
          that.sheetList = content.concat(list)
          that.mescroll.endByPage(that.pageSize, totalPage)
        }, 200)
      } else {
        uni.hideLoading()
        that.firstLoad = false
        that.mescroll.endByPage(0, 0)
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    handlerValue(value) {
      const that = this
      let isEmpty = false
      if (value && (value[0] === ' ' || value[value.length - 1] === ' ')) {
        isEmpty = true
      }
      this.$nextTick(() => {
        // 表情空格过滤
        const wordValue = filterSpace(value)
        if (!wordValue) {
          this.objModel.siteChecked = {}
        }
        if (this.objModel.currentIndex === 0 || this.objModel.currentIndex === 1) {
          this.objModel.keyword = wordValue
        } else if (this.objModel.currentIndex === 2) {
          this.objModel.proxyKeyword = wordValue
        }

        if (isEmpty) {
          return
        }

        clearTimeout(that.timeId)
        that.timeId = setTimeout(() => {
          that.switchQuery()
        }, 0)
      })
    },
    switchQuery() {
      const that = this
      that.pageIndex = 1
      that.sheetList = []
      // that.customList = []
      if (that.objModel.currentIndex === 0 || that.objModel.currentIndex === 1) {
        if (that.objModel.keyword && that.objModel.keyword.length > 0) {
          that.dataType = 'query'
        } else {
          that.dataType = 'user'
        }
      } else if (that.objModel.currentIndex === 2) {
        if (that.objModel.proxyKeyword && that.objModel.proxyKeyword.length > 0) {
          that.dataType = 'query'
        } else {
          that.dataType = 'user'
        }
      }

      this.mescroll && this.mescroll.scrollTo(0)
      this.mescroll.resetUpScroll()
    },

    // 面单手机号验证成功
    sheetCheckSuccess() {
      if (this.verifyType === 'sheet') {
        this.checkSheetOther(this.sheetItem)
      } else if (this.verifyType === 'mobile') {
        this.switchQuery()
      }
    },
    titleClick(index) {
      if (this.objModel.currentIndex === index) return
      this.$set(objModel, 'currentIndex', index)
    },
    openSite(val) {
      if (JSON.stringify(this.objModel.coordinate) !== JSON.stringify(val)) {
        this.objModel = {
          ...this.objModel,
          siteChecked: {},
          coordinate: JSON.parse(JSON.stringify(val || {}))
        }
        this.searchSheetByMobile('start', '')
      }
      this.$refs.siteListPopup.open()
    },
    // 跳转充值记录
    toBuySheetHistory() {
      uni.navigateTo({
        url: this.$urls.CHARGERECORDS
      })
    },
    closedBanner() {
      this.$nextTick(() => {
        if (this.objModel.keyword) {
          this.topH = 313
        } else {
          this.topH = 206
        }
        this.isActivityWitch = !this.isActivityWitch
      })
    },
    goLottery() {
      if (!this.loginStauts) return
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
    removeDuplicate(arr) {
      const newArr = []
      arr.forEach(item => {
        const obj = newArr.find(subitem => item.eleShopAndSiteName === subitem.eleShopAndSiteName)
        if (!obj || obj.length === 0) {
          newArr.push(item)
        }
      })
      return newArr
    },
    confirmSteps() {
      this.mulPayPrice = this.removeDuplicate(this.mulPayPrice)
      this.selectMulList = this.removeDuplicate(this.selectMulList)
      this.$refs.confirmSelectElect.open()
    },
    steps() {
      this.mulPayPrice = this.removeDuplicate(this.mulPayPrice)
      this.selectMulList = this.removeDuplicate(this.selectMulList)
      // 储存选中面单
      const arr = JSON.parse(JSON.stringify(this.selectMulList))
      const payPrices = JSON.parse(JSON.stringify(this.mulPayPrice))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
      this.SET_MUL_PAY_PRICE_SITE(payPrices)
      uni.navigateTo({
        url: this.$urls.MULCREATEORDER
      })
    },
    regainSelectSheet(item) {
      // 已选中的面单从报价数组中去除当前点击面单的报价信息
      const idex = this.mulPayPrice.findIndex(el => el.eleShopAndSiteName === item.eleShopAndSiteName)
      if (idex >= 0) {
        this.mulPayPrice.splice(idex, 1)
      }
      const index = this.sheetList.findIndex(el => el.eleShopAndSiteName === item.eleShopAndSiteName)
      if (index >= 0) {
        this.$set(this.sheetList[index], 'isSelect', false)
      }

      const selectMulList = []
      this.selectMulList.forEach(element => {
        if (element.eleShopAndSiteName !== item.eleShopAndSiteName) {
          selectMulList.push(element)
        }
      })
      this.selectMulList = selectMulList
      showTip('删除成功', '', 2000)
      // if (selectMulList.length <= 0) {
      //   this.$refs.confirmSelectElect.close()
      // }
    },
    clearSelectSheet() {
      this.mulPayPrice = []
      this.selectMulList = []
      this.sheetList.forEach((item, index) => {
        Object.assign(item, {
          ...item,
          isSelect: false
        })
      })
    },
    concelSelectedElect() {
      this.$refs.confirmSelectElect.close()
    },
    payTypeBtnConcel() {
      this.$refs.dialogPayType.close()
    },
    confirmSelectedElect() {
      if (this.selectMulList.length <= 0) {
        showTip('请选择充值的面单', '', 2000)
        return
      }
      this.$refs.confirmSelectElect.close()
      // 储存选中面单
      const arr = JSON.parse(JSON.stringify(this.selectMulList))
      const payPrices = JSON.parse(JSON.stringify(this.mulPayPrice))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
      this.SET_MUL_PAY_PRICE_SITE(payPrices)
      uni.navigateTo({
        url: this.$urls.MULCREATEORDER
      })
    },
    showWeixinNotSupport() {
      showTip('仅支持在快递管家PC、APP、支付宝充值')
    },
    changeChoice(e) {
      this.objModel = {
        ...this.objModel,
        siteChecked: JSON.parse(JSON.stringify(e))
      }
    },
    // 手机号查面单 - 查询电子面单列表
    async searchSheetByMobile(type, keyWord) {
      const that = this
      if (type === 'start') {
        that.$nextTick(() => {
          that.sitePageIndex = 1
          that.sitePageTotal = 0
          that.siteNotMore = false
        })
        that.$refs.siteListPopup.goTop()
      }
      const params = {
        current: that.sitePageIndex,
        pageSize: that.sitePageSize,
        keyword: keyWord || '',
        coordinate:
          this.objModel.coordinate && (this.objModel.coordinate.lat || this.objModel.coordinate.lng)
            ? this.objModel.coordinate
            : null
      }
      const res = await pageSiteInfoApi(params)
      if (res.status && res.list && res.list.length > 0) {
        if (type === 'add') {
          that.siteListByMobile = that.siteListByMobile.concat(res.list)
        } else {
          this.siteListByMobile = res.list
        }
        this.sitePageTotal = Math.ceil(res.total / this.sitePageSize)
        if (this.sitePageIndex === this.sitePageTotal) {
          this.siteNotMore = true
        }
      } else {
        if (type === 'add') {
          that.siteListByMobile = that.siteListByMobile.concat([])
        } else {
          this.siteListByMobile = []
        }
        this.sitePageTotal = 0
        this.siteNotMore = true
      }
    },
    // 手机号查面单 - 触底加载
    searchSiteNext(keyWord) {
      if (!this.siteNotMore) {
        this.sitePageIndex += 1
        if (this.sitePageIndex <= this.sitePageTotal) {
          this.searchSheetByMobile('add', keyWord)
        }
      }
    },
    // closeBtnClick() {
    //   this.isNoticeOpen = false
    //   uni.setStorageSync('noticeOpen', true)
    // },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.$set(this.objModel, 'selectH', 0)
    },
    openAccount(e) {
      this.$set(this.objModel, 'selectH', e)
    },
    selectChannel(e) {
      this.$set(this.objModel, 'accountChecked', e)
      this.hideDropdownList()
    },
    // 校验是否展示代客充值入口
    checkDisplayProxy() {
      const params = {}
      const that = this
      return new Promise((resolve, reject) => {
        checkDisplayProxyApi(params)
          .then(res => {
            console.log('-----checkDisplayProxy:', res)
            if (res && res.status) {
              this.isCheckDisplayProxy = true
              if (Number(that.options.tabIndex) === 2) {
                that.$set(that.objModel, 'currentIndex', Number(that.options.tabIndex))
              }
              resolve(res)
              return
            }
            this.isCheckDisplayProxy = false
            resolve(res)
          })
          .catch(err => {
            this.isCheckDisplayProxy = false
            console.log('-----checkDisplayProxy-err:', err)
            resolve(err)
          })
      })
    },
    // 获取用户充值的代理业务员列表
    listProxyEmp(sheet) {
      const params = {}
      return new Promise((resolve, reject) => {
        listProxyEmpApi(params)
          .then(res => {
            if (res.status && res.result && res.result.length > 0) {
              let channelArr = this.objModel.channelArr
              let accountChecked = this.objModel.accountChecked
              let result = res.result || []
              result = result.map(el => {
                el.desc = `${el.empName}-${el.empCode}-${el.siteName}`
                el.selected = !!(el.empCode === accountChecked.empCode)
                return { ...el }
              })
              channelArr = result
              const items = result.filter(el => el.empCode === accountChecked.empCode)
              if (!items || items.length <= 0) {
                result[0].selected = true
                accountChecked = result[0]
              }
              this.$set(this.objModel, 'channelArr', channelArr)
              this.$set(this.objModel, 'accountChecked', accountChecked)

              if (!this.isCheckDisplayProxy || result.length <= 0) {
                this.$set(this.objModel, 'showProxyCustomer', false)
              } else {
                this.$set(this.objModel, 'showProxyCustomer', true)
              }
              resolve(res)
            } else {
              this.$set(this.objModel, 'channelArr', [])
              this.$set(this.objModel, 'accountChecked', {})
              this.$set(this.objModel, 'showProxyCustomer', false)
              resolve(false)
            }
          })
          .catch(err => {
            this.$set(this.objModel, 'channelArr', [])
            this.$set(this.objModel, 'accountChecked', {})
            this.$set(this.objModel, 'showProxyCustomer', false)
            resolve(false)
          })
      })
    },
    refresh() {
      if (!this.loginStauts) return
      if (this.objModel.currentIndex === 0 || this.objModel.currentIndex === 1) {
        this.handlerValue(this.objModel.keyword)
      } else if (this.objModel.currentIndex === 2) {
        this.handlerValue(this.objModel.proxyKeyword)
      }
    },
    clickProxyItem(item) {
      uni.navigateTo({
        url: `${this.$urls.PROXYCUSTOMER}?from=${this.pageName}&crmCustomerCode=${item.crmCustomerCode}`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.yearActivityBanner {
  ::v-deep {
    .banner {
      top: 206rpx !important;
    }
  }
}
.yearActivityBanner-key {
  ::v-deep {
    .banner {
      top: 491rpx !important;
    }
  }
}
@import './buySheet.scss';
</style>
