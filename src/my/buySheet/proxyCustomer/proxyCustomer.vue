<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-09-18 14:03:11
-->
<template>
  <view class="query">
    <search-tabs
      ref="searchTabs"
      v-model="objModel"
      @focusInput="focusInput"
      @blurInput="blurInput"
      @input="changeModel"
    ></search-tabs>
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
      <proxy-sheet-list
        ref="sheetList"
        :dataType="dataType"
        :sheetList="sheetList"
        :tabIndex="objModel.currentIndex"
        :firstLoad="firstLoad"
        :notMore="notMore"
        @checkSheetOther="checkSheetOther"
        @clickProxyItem="clickProxyItem"
        @refresh="refresh"
      ></proxy-sheet-list>
    </mescroll-uni>
    <footer-count-steps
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
    <zto-dialog
      ref="proxyRechange"
      :maskClick="false"
      :title="'温馨提示'"
      :showClose="true"
      :btnList="proxyRechangeBtnList"
      @closeBtn="handleProxyCancel"
      @cancel="handleProxyCancel"
      @confirm="handleProxyConfirm"
    >
      <view slot="content" class="info">
        <view class="proxy-title-one" style="textAlign:center;color:#1f2835;fontSize:28rpx;">
          【代客充值】是以网点报价帮客户买面单，客户的费用需线下收取
        </view>
        <view
          class="proxy-title-two"
          style="textAlign:center;color:#006aff;fontSize:26rpx;display:flex;alignItems:center;justifyContent: center;height:50rpx;marginTop:10rpx;"
          @tap.stop="onProxyChangeBox"
        >
          <label class="allradio">
            <image
              v-if="isProxyChecked"
              class="select-tips"
              style="width:32rpx;"
              src="https://fscdn.zto.com/fs8/M04/1F/17/CgRRcWKGYbeACKBOAAAB-QUpYfw628.png"
              mode="widthFix"
            />
            <image
              v-if="!isProxyChecked"
              class="no-select-tips"
              style="width:32rpx;"
              src="https://fscdn.zto.com/fs21/M02/68/A2/CgRRhGKGYc6AbVd0AAABTHE_poQ459.png"
              mode="widthFix"
            />
            <span class="allradio-txt">不再显示此提示</span>
          </label>
        </view>
      </view>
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
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { PAY_TYPE } from '@/constants/constants'
import { showTip } from '@/utils/util'
import mobileVerification from '@/components/buysheet/mobileVerification'
import hintDialog from '@/components/buysheet/hintDialog'
import searchTabs from '@/components/buysheet/searchTabs'
import proxySheetList from '@/components/buysheet/proxySheetList'
import loginHint from '@/components/buysheet/loginHint'
import footerCountSteps from '@/components/buysheet/footerCountSteps'
import confirmSelectElect from '@/components/buysheet/confirmSelectElect'
import siteListByMobile from '@/components/buysheet/siteListByMobile'
import priceHint from '@/utils/mixins/priceHint.js'
import { filterSpace } from '@/utils/regExps'
import { getPayPrice } from '@/api/buySheet/buySheet'
import { queryRechargeElectronicAccountListApi } from '@/api/sheetRecharge'
import { getPlatform } from '@/utils/compatible'
// 配置信息
const app = getApp()
export default {
  components: {
    searchTabs,
    MescrollUni,
    mobileVerification,
    hintDialog,
    proxySheetList,
    loginHint,
    footerCountSteps,
    confirmSelectElect,
    siteListByMobile
  },
  mixins: [priceHint],
  data() {
    return {
      pageName: 'proxyCustomer',
      platfrom: getPlatform(),
      dataType: 'user', // 数据源：用户绑定的面单 or 关键字搜索的面单
      objModel: {
        pro: 'proxyCustomer',
        isFocus: false,
        isProxyFocus: false,

        keyword: '', // 输入的关键字
        proxyKeyword: '', // 输入的关键字

        currentIndex: 1, // tab 存在值
        selectH: 0,

        showMul: true,
        showProxyCustomer: true,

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
          bottom: 220, // 到底部的距离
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
      isBottom: 100,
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
      proxyRechangeBtnList: [
        {
          text: '取消',
          event: 'cancel'
        },
        {
          text: '继续充值',
          event: 'confirm'
        }
      ],
      mulPayPrice: [],
      mulSheetArr: [],
      titleTips: '与已选面单结算方式不同',
      contentTips: '批量充值仅支持结算方式相同的面单进行充值，该面单与已选面单结算方式不同，无法同批次充值',
      topH: 108,
      options: {},
      isProxyChecked: false,
      rechargeScene: 'proxy', // 本页面是代客充值 标示
      validateMarketingContractSubject: false // 市场部检验灰度
    }
  },
  computed: {
    ...mapState({
      sheetCheckedAccount: state => state.buySheet.sheetCheckedAccount // 选中的合作网点
    }),
    isWeiXin() {
      return this.platfrom === 'weixin'
    },
    isAlipay() {
      return this.platfrom === 'alipay'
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
      uni.showLoading()
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
      this.isFirstLoad = false
    }
    this.loginStauts = loginRes
  },
  beforeDestroy() {
    clearTimeout(this.timeId)
  },
  onUnload() {},
  onShareAppMessage() {},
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
      this.getUserBindList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    checkSheetOther(item, index) {
      const that = this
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
            (result.settlementMode === PAY_TYPE.SPOT &&
              ((that.rechargeScene !== 'proxy' && result.unitPrice) ||
                (that.rechargeScene === 'proxy' && result.siteUnitPrice)))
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
      result.rechargeScene = this.rechargeScene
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
            siteUnitPrice: result.siteUnitPrice,
            rechargeScene: this.rechargeScene,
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
      const isAllSameElements = this.areAllSubArraysEqual(contractSubjectLists)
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
      const that = this
      if (subArr1.length !== subArr2.length) return false
      // 检查 subArr1 的每个对象是否能在 subArr2 中找到
      return subArr1.every(obj1 => subArr2.some(obj2 => that.deepEqualObjects(obj1, obj2)))
    },
    // 检查所有子数组是否相同
    areAllSubArraysEqual(arr) {
      const that = this
      if (arr.length <= 1) return true
      const first = arr[0]
      return arr.every(subArr => that.areSubArraysEqual(subArr, first))
    },
    // 获取报价
    getPrice(sheet) {
      const params = {
        electronicAccount: sheet.eleNo,
        siteCode: sheet.siteCode,
        rechargeScene: this.rechargeScene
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
    highlightKeyword(label, isDisabled) {
      const that = this
      if (!that.objModel.keyword) return label
      const strHtml = label.replace(
        new RegExp(that.objModel.keyword),
        isDisabled
          ? `<span>${that.objModel.keyword}</span>`
          : `<span style="color: #006aff;">${that.objModel.keyword}</span>`
      )
      return strHtml
    },
    // 获取用户最近充值过的、已绑定电子面单
    async getUserBindList() {
      const that = this

      if (that.pageIndex === 1) {
        // uni.showLoading()
        that.firstLoad = true
        that.notMore = false
        that.selectMulList = []
        that.mulPayPrice = []
      }
      const params = {
        keyword: that.objModel.keyword || '',
        customerCode: this.options.crmCustomerCode || '',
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
          element.isDisabled = !(element.siteUnitPrice && element.settlementMode === PAY_TYPE.SPOT)
          element.eleThree = element.eleNo || ''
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
      element.shopOne = shopOne
      element.shopTwo = shopTwo
      element.shopThree = shopThree
      element.isHightSite = false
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
        this.objModel.keyword = wordValue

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
      if (that.objModel.keyword && that.objModel.keyword.length > 0) {
        that.dataType = 'query'
      } else {
        that.dataType = 'user'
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
      const noticeAlertOpen = uni.getStorageSync('noticeAlertOpen') === '1' || false
      if (noticeAlertOpen) {
        this.handleProxyConfirm()
        return
      }
      // 弹窗提示
      this.$refs.proxyRechange.open()
    },
    handleProxyCancel() {
      if (this.isProxyChecked) {
        uni.setStorageSync('noticeAlertOpen', '1')
      }
      this.$refs.proxyRechange.close()
    },
    handleProxyConfirm() {
      if (this.isProxyChecked) {
        uni.setStorageSync('noticeAlertOpen', '1')
      }
      this.$refs.confirmSelectElect.close()
      this.mulPayPrice = this.removeDuplicate(this.mulPayPrice)
      this.selectMulList = this.removeDuplicate(this.selectMulList)
      // 储存选中面单
      const arr = JSON.parse(JSON.stringify(this.selectMulList))
      const payPrices = JSON.parse(JSON.stringify(this.mulPayPrice))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
      this.SET_MUL_PAY_PRICE_SITE(payPrices)
      uni.navigateTo({
        url: `${this.$urls.MULCREATEORDER}?from=proxyCustomer&rechargeScene=proxy`
      })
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
    regainSelectSheet(item) {
      // if (this.selectMulList && this.selectMulList.length <= 1) {
      //   showTip('需至少保留一个面单', '', 2000)
      //   return
      // }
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
      this.steps()
    },
    showWeixinNotSupport() {
      showTip('仅支持在快递管家PC、APP、支付宝充值')
    },
    onProxyChangeBox() {
      this.isProxyChecked = !this.isProxyChecked
      console.log('----onProxyChangeBox:', this.isProxyChecked)
    },
    refresh() {
      if (!this.loginStauts) return
      this.handlerValue(this.objModel.keyword)
    }
  }
}
</script>
<style lang="scss" scoped>
@import 'proxyCustomer';
</style>
