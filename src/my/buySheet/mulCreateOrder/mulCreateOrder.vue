<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2023-12-19 10:11:00
-->
<template>
  <view class="sheet">
    <view class="sheet-form">
      <view class="sheet-type">
        <view class="type-title">批量设置充值数量(单)</view>
        <view class="num-list">
          <view
            v-for="(item, index) in numList"
            :key="index"
            class="num-item"
            :class="{ checked: numListChecked === item }"
            @tap="checkNum(item)"
            >{{ item }}
          </view>
          <view class="num-item num-item-input">
            <input
              v-model="numText"
              type="number"
              class="num-input-other"
              :class="numText ? 'num-item-input-pad' : ''"
              maxlength="10"
              placeholder="其他数量"
              placeholder-style="color:#C2C4C8;font-weight:400;font-size:28rpx;"
              @focus="inputFocus(10)"
              @blur="changeNum(10)"
              @input="clearNotNum($event, 10)"
            />
            <view v-if="numText" class="cancel-wrap" @tap="clearWaybill(10)">
              <image
                class="close-img"
                src="https://fscdn.zto.com/fs41/M08/A6/2F/CgRRbWU3jNyAQB8WAAADnSvfjI0877.png"
                mode="aspectFit"
              />
            </view>
          </view>
        </view>
      </view>
    </view>
    <view v-for="(item, index) in mulSheetCheckedAccountArr" :key="index" class="sheet-form">
      <view class="item-hang">
        <view class="platform-logo">
          <image class="platform-logo-img" :src="item.platformLogo" mode="scaleToFill" />
        </view>
        <view class="type-value">
          <view class="type-value-width facesheettext">{{ item.eleShopAndSiteName }}</view>
        </view>
        <view class="delete-item" @click="deleteSheetItem(item, index)">
          <image
            style="width:28rpx;height:28rpx;"
            src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/e514a6046f2b4dd599503a5f0b61d8c9.png"
            mode="aspectFit"
          />
        </view>
      </view>
      <view v-if="item.contractSubject" class="item-hang line">
        <view class="item-hang-title">合同主体</view>
        <view class="type-value">
          <view class="type-value-he facesheettext">{{ item.contractSubject }}</view>
        </view>
      </view>
      <view class="num-input-box otherHeight">
        <view class="num-input-box-sub">
          <view class="type-title">充值数量</view>
          <input
            v-model="item.numText"
            type="number"
            class="num-input-other"
            maxlength="10"
            placeholder="请输入充值数量"
            placeholder-style="color:#C2C4C8;font-weight:400;font-size:32rpx;"
            @focus="inputFocus(index)"
            @blur="changeNum(index)"
            @input="clearNotNum($event, index)"
          />
          <view v-if="item.numText" class="cancel-wrap" @tap="clearWaybill(index)">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M08/A6/2F/CgRRbWU3jNyAQB8WAAADnSvfjI0877.png"
              mode="aspectFit"
            />
          </view>
          <view class="num-unit">单</view>
        </view>

        <!-- <view v-if="showNumTipsError" class="num-tips num-tips-error">网点面单余额不足，无法充值</view>
        <view v-else-if="showNumTipsOne" class="num-tips"
          >网点面单余额不足，继续充值只能使用{{ platfrom === 'alipay' ? '支付宝支付' : '微信支付' }}
        </view> -->
        <view v-if="item.errorTips" :style="{ color: item.color }" class="num-tips num-tips-error">{{
          item.errorTips
        }}</view>
      </view>
      <view class="item-price">
        <view class="current-mount flex-c" @tap="refreshSheetAmount(item, index)">
          <span>余额:</span>
          <span>{{ item.sheetAmount || item.sheetAmount === 0 ? item.sheetAmount : '--' }}</span>
          <image
            class="refresh2"
            :class="item.isLoadingSingleSheetAmount ? 'circle' : ''"
            src="https://fscdn.zto.com/fs41/M00/97/10/CgRReWaxxbCAYwxLAAAFN_lapHU395.png"
            mode="aspectFit"
          />
        </view>
        <view v-if="item.settlementMode === PAY_TYPE.SPOT" class="unit">
          <span v-if="isProxy">网点报价:¥{{ item.siteUnitPrice ? item.siteUnitPrice : '-' }}</span>
          <span v-else>{{ item.unitPrice ? item.unitPrice : '-' }}元/单</span>
        </view>
        <view v-else class="unit">{{ item.unitPrice || item.unitPrice === 0 ? item.unitPrice : '-' }}元/单</view>
        <view class="total">合计</view>
        <view v-if="item.settlementMode === PAY_TYPE.SPOT" class="money"
          >¥{{ item.totalFee ? item.totalFee : '-' }}</view
        >
        <view v-else class="money">¥{{ item.totalFee || item.totalFee === 0 ? item.totalFee : '-' }}</view>
      </view>
    </view>
    <view class="sheet-paytype">
      <view class="paytype-title">支付方式</view>
      <view
        v-if="isSettlementMode"
        class="paytype-box"
        :class="!offLinePayTyper ? 'paytype-box-gray' : ''"
        @click="onChangeOffLinePayType"
      >
        <view class="paytype-icon" :class="!offLinePayTyper ? 'settlementMode-gray' : 'settlementMode'"></view>
        <view class="paytype-name">线下结算</view>
        <span v-if="!offLinePayTyper" class="tag-item">无法充值</span>
        <view class="paytype-icon select" :class="{ radio: offLinePayTyper, noselect: !offLinePayTyper }"></view>
      </view>
      <block v-if="!isSettlementMode">
        <view
          v-for="(item, index) in payTypeList"
          :key="index"
          class="paytype-box mulline"
          :class="
            item.status !== 'enable' ||
            (item.status === 'enable' &&
              !showNumTipsError &&
              (getSiteAmountNotEnoughPayTypeStatus(item) ||
                getPayTypeStatus(item) ||
                (item.payType === PAY_TYPE_CHANNEL.WALLET && isSalesmanNamePriceArr.length)))
              ? 'paytype-box-gray'
              : ''
          "
          @click="onChangePayType(item)"
        >
          <view
            class="paytype-icon"
            :class="
              PAY_TYPE_CHANNEL_OBJ[item.payType].logo +
                (item.status !== 'enable' ||
                (item.status === 'enable' &&
                  !showNumTipsError &&
                  (getSiteAmountNotEnoughPayTypeStatus(item) ||
                    !!item.balanceIsNotEnough ||
                    (item.payType === PAY_TYPE_CHANNEL.WALLET && isSalesmanNamePriceArr.length)))
                  ? '-gray'
                  : '')
            "
          ></view>
          <view class="paytype-name">
            <view class="paytype-name-top">
              <span class="pay-name-left">{{ item.payTypeName }}&nbsp;{{ '' }}</span>
              <span
                v-if="
                  item.payType !== PAY_TYPE_CHANNEL.WEIXIN &&
                    item.payType !== PAY_TYPE_CHANNEL.ALIPAY &&
                    item.payType !== PAY_TYPE_CHANNEL.SETTLEMENTMODE &&
                    item.balance !== null &&
                    item.balance !== undefined &&
                    item.balance !== ''
                "
                class="name-yu-e"
              >
                (可用余额：{{ item.balance || item.balance === 0 ? item.balance : '-' }})</span
              >
              <span
                v-for="(subitem, idex) in item.tags"
                :key="idex"
                class="tag-item"
                :class="{
                  hot: subitem === '推荐' || subitem === '0手续费',
                  hidden:
                    item.status === 'enable' &&
                    !!item.siteAmountsNotEnough &&
                    !showNumTipsError &&
                    ((!isSettlementMode && isStraightChainOrNotOpenWalletOrNotCondition) || isSettlementMode)
                }"
              >
                {{ subitem }}
              </span>

              <span
                v-if="
                  item.status === 'enable' &&
                    (((item.payType === PAY_TYPE_CHANNEL.PRWALLET || item.payType === PAY_TYPE_CHANNEL.WALLET) &&
                      !!item.siteAmountsNotEnough &&
                      [1, 3, 5].includes(showWhichRechangeMode.mode)) ||
                      (item.payType === PAY_TYPE_CHANNEL.WALLET && isSalesmanNamePriceArr.length))
                "
                class="tag-item"
                >不支持</span
              >
              <span
                v-else-if="
                  item.status === 'enable' &&
                    !showNumTipsError &&
                    !!item.siteAmountsNotEnough &&
                    [1, 3].includes(showWhichRechangeMode.mode) &&
                    item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
                    !isSiteWalletOpen &&
                    !isSettlementMode
                "
                class="tag-item"
                >网点未开通钱包</span
              >
              <span
                v-else-if="
                  item.status === 'enable' &&
                    !showNumTipsError &&
                    !!item.siteAmountsNotEnough &&
                    ((!isSettlementMode && [2, 4, 6].includes(showWhichRechangeMode.mode)) || isSettlementMode)
                "
                class="tag-item"
                >无法充值</span
              >
              <span v-else-if="item.status === 'enable' && getPayTypeStatus(item)" class="tag-item">余额不足</span>
            </view>

            <view
              v-if="item.payType === PAY_TYPE_CHANNEL.PRWALLET && (item.accountName || item.siteName)"
              class="paytype-bottom"
            >
              {{ item.accountName || '' }} | {{ item.siteName || '' }}
            </view>
          </view>
          <view
            v-if="item.payType === PAY_TYPE_CHANNEL.WALLET || item.payType === PAY_TYPE_CHANNEL.PRWALLET"
            class="paytype-icon select"
            :class="{
              radio: item.status === 'enable' && payTyper === item.payType,
              noselect:
                item.status !== 'enable' ||
                (payTyper !== item.payType &&
                  (getSiteAmountNotEnoughPayTypeStatus(item) ||
                    getPayTypeStatus(item) ||
                    (item.payType === PAY_TYPE_CHANNEL.WALLET && isSalesmanNamePriceArr.length)))
            }"
          ></view>
          <view
            v-else
            class="paytype-icon select"
            :class="{
              radio: item.status === 'enable' && payTyper === item.payType,
              noselect: item.status !== 'enable' || getSiteAmountNotEnoughPayTypeStatus(item)
            }"
          ></view>
        </view>
      </block>
    </view>
    <view class="space-empty"></view>
    <view v-if="!isInputFocus" class="pay-agreement" @tap="choiceAgreement">
      <view class="agreement-icon" :class="{ checked: agreementChecked }"></view>
      <view class="agreement-text">
        我已阅读并同意《<text class="agreement-title" @tap.stop="agreementOpen">充值购买协议</text>》
      </view>
    </view>
    <view v-if="!isInputFocus" class="sheet-footer">
      <view class="sheet-left">
        <view class="sheet-amount">
          应付总金额
          <view v-if="!isSettlementMode" class="amount-text"
            >¥{{ sheetAmount && sheetAmount.totalFee ? sheetAmount.totalFee : '-' }}</view
          >
          <view v-else class="amount-text"
            >¥{{
              sheetAmount && (sheetAmount.totalFee || sheetAmount.totalFee === 0) ? sheetAmount.totalFee : '-'
            }}
            (线下结算)</view
          >
        </view>
        <view v-if="sheetAmount && sheetAmount.serviceFee" class="sheet-service">
          含{{ sheetAmount.serviceFee }}元手续费
        </view>
      </view>
      <view
        class="sheet-submit"
        :class="
          (!isSettlementMode && !payTyper) || (isSettlementMode && !offLinePayTyper) ? 'sheet-submit-disable' : ''
        "
        @tap="onPay"
        >提交</view
      >
    </view>
    <!-- 购买协议 -->
    <agreement ref="agreement" @agreeAgreement="agreeAgreement"></agreement>
    <!-- 月结立即充值二次确认弹窗 -->
    <settlementModeConfirm
      ref="settlementModeConfirm"
      :pro="'mul'"
      :btnList="btnsList"
      :numChecked="totalChargeCount"
      :totalSheetCount="totalSheetCount"
      @concel="concelSettlement"
      @confirm="confirmSettlement"
    ></settlementModeConfirm>
    <zto-action-sheet
      ref="actionSheet"
      :show="showActionSheet"
      :tips="tips"
      :item-list="itemList"
      :mask-closable="maskClosable"
      :color="color"
      :size="size"
      :concelTxt="concelTxt"
      :is-cancel="isCancel"
      @click="itemPayTypeClick"
      @cancel="closeActionSheet"
    ></zto-action-sheet>
  </view>
</template>

<script>
import { SceneWallet } from 'ep-open-tool-mini'
import { mapState, mapMutations } from 'vuex'
import { getPlatform } from '@/utils/compatible'
import { PAY_TYPE, PAY_TYPE_CHANNEL, PAY_TYPE_CHANNEL_OBJ } from '@/constants/constants'
import agreement from '@/components/buysheet/agreement'
import settlementModeConfirm from '@/components/buysheet/settlementModeConfirm/settlementModeConfirm'
import { showTip, debounce } from '@/utils/util'
import priceHint from '@/utils/mixins/priceHint.js'
import { wxLogin } from '@/utils/service'
import { dto } from '@/utils/userDto.js'
import { getPropertiesFromApollo } from '@/api/userInfo'
import {
  toAppPay,
  getAlipayWalletValidateContractSubjectApi,
  getAlipayWallet,
  queryBalanceApi,
  electronicRechargeOrderDetailApi
} from '@/api/buySheet/buySheet'
import { listPayFeeApi, batchCreateRechargeOrderApi } from '@/api/sheetRecharge/index'
// 配置信息
const app = getApp()
export default {
  components: {
    agreement,
    settlementModeConfirm
  },
  mixins: [priceHint],
  data() {
    return {
      contractSubject: '',
      platfrom: getPlatform(),
      PAY_TYPE,
      isCommonCountSwitch: false,
      numList: [500, 1000, 2000, 5000, 10000], // 充值单位
      numChecked: null, // 选中的充值单位
      numListChecked: null,
      offLinePayTyper: 1,
      sheetAmount: {}, // 应付金额
      agreementChecked: false, // 协议状态
      deviceId: '', // 设备id
      loginMobile: '', // 登录的手机号
      options: {},
      from: '',
      numText: '', // 输入的充值单位
      paySwitch: true, // 支付防抖开关
      authCode: '',
      totalChargeCount: 0,
      totalSheetCount: 0,
      isInputFocus: false,
      btnsList: [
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
      isHasAlertIng: false,
      payTyper: this.getDefaultPayType(),
      PAY_TYPE_CHANNEL,
      PAY_TYPE_CHANNEL_OBJ,
      orderNo: undefined,
      isFirstLoad: true,
      isSiteAmountNotEnough: false
    }
  },
  computed: {
    ...mapState({
      mulSheetCheckedAccount: state => state.buySheet.mulSheetCheckedAccount, // 批量选中的电子面单
      mulPayPriceSite: state => state.buySheet.mulPayPriceSite // 批量面单单价
    }),
    // 判断是月结支付方式
    isSettlementMode() {
      const { mulPayPriceSite } = this
      const flag =
        mulPayPriceSite && mulPayPriceSite.length && mulPayPriceSite[0].settlementMode === PAY_TYPE.OFFLINEMONTHLY
      return flag
    },
    isProxy() {
      const { options } = this
      return !!(
        (options.from === 'scanCode' || options.from === 'buySheetHistory' || options.from === 'proxyCustomer') &&
        options.rechargeScene === 'proxy'
      )
    },
    payTypeList() {
      const { mulPayPriceSite, isGrayForBatchSupportMerchantWallet, isProxy } = this
      if (mulPayPriceSite && mulPayPriceSite.length > 0) {
        let payTypeList = mulPayPriceSite[0].payTypeList || []
        payTypeList = payTypeList.filter(
          el =>
            el.payType === PAY_TYPE_CHANNEL.ALIPAY ||
            (el.payType === PAY_TYPE_CHANNEL.WALLET && isGrayForBatchSupportMerchantWallet && !isProxy)
        )
        return payTypeList
      }
      return []
    },
    mulPayPriceSiteArr() {
      const { mulPayPriceSite } = this
      return JSON.parse(JSON.stringify(mulPayPriceSite))
    },
    isSalesmanNamePriceArr() {
      const { mulPayPriceSite } = this
      return mulPayPriceSite.filter(el => el.salesmanName) || []
    },
    mulSheetCheckedAccountArr() {
      const { mulSheetCheckedAccount } = this
      return JSON.parse(JSON.stringify(mulSheetCheckedAccount || []))
    },

    // // 判断是否都为空或者没填写
    // isEleLoopEmptyCount() {
    //   const { mulSheetCheckedAccountArr } = this
    //   const flag = mulSheetCheckedAccountArr.every(
    //     el => el && (el.numText === '' || el.numText === undefined || el.numText === null)
    //   )
    //   return !!flag
    // },
    // isAllSiteCanPay() {
    //   const item = this.mulSheetCheckedAccountArr.find(el => el.isSiteCanPay === false)
    //   if (item) {
    //     this.$nextTick(() => {
    //       this.offLinePayTyper = ''
    //     })
    //     return false
    //   } else {
    //     this.$nextTick(() => {
    //       this.offLinePayTyper = 1
    //     })
    //   }
    //   return true
    // },
    isOverdraftSiteAmount() {
      const { mulPayPriceSiteArr } = this
      const items = mulPayPriceSiteArr.filter(el => !!el.overdraftSiteAmount) || []

      return items.length === mulPayPriceSiteArr.length
    },
    isGrayForBatchSupportMerchantWallet() {
      return !!(
        app?.globalData?.store?.getters?.grayMap &&
        app.globalData.store.getters.grayMap.grayForBatchSupportMerchantWallet
      )
    },
    showNumTipsOne() {
      const { mulSheetCheckedAccountArr, isSettlementMode, isSalesmanNamePriceArr, isSiteAmountNotEnough } = this
      if (isSalesmanNamePriceArr && isSalesmanNamePriceArr.length) {
        return false
      }
      const item = mulSheetCheckedAccountArr.find(
        el => isSiteAmountNotEnough && el.overdraftSiteAmount && !isSettlementMode
      )
      return !!item
    },
    showNumTipsError() {
      const { mulSheetCheckedAccountArr } = this
      const item = mulSheetCheckedAccountArr.find(
        el =>
          el.errorTips.indexOf('购买数量不能低于') !== -1 ||
          el.errorTips.indexOf('购买数量不能高于') !== -1 ||
          el.errorTips.indexOf('今日购买额度剩余') !== -1 ||
          el.errorTips.indexOf('网点设置的最大可用库存余额上限') !== -1
      )
      return !!item
    },
    isSiteAmount() {
      const { mulPayPriceSite } = this
      if (mulPayPriceSite && mulPayPriceSite.length > 0) {
        return mulPayPriceSite[0].siteAmount || 0
      }
      return 0
    },
    isSiteRechargeMode() {
      const { mulSheetCheckedAccountArr } = this
      const firstSheet = mulSheetCheckedAccountArr.length ? mulSheetCheckedAccountArr[0] : {}
      return firstSheet.siteRechargeMode
    },
    isSiteWalletOpen() {
      const { mulPayPriceSite } = this
      const payPriceSiteArr = mulPayPriceSite && mulPayPriceSite.length > 0 ? mulPayPriceSite : []
      const flag =
        payPriceSiteArr.filter(el =>
          (el.payTypeList || []).find(
            ins => ins.payType === PAY_TYPE_CHANNEL.ALIPAY && ins?.extend?.aliPayHeadquartersWalletOpen
          )
        ) || []
      return !!(flag.length === payPriceSiteArr.length)
    },
    isHasAliPayPayType() {
      const { mulPayPriceSite } = this
      const payPriceSite = mulPayPriceSite && mulPayPriceSite.length > 0 ? mulPayPriceSite[0] : {}
      const payTypeList = payPriceSite.payTypeList || []
      return !!payTypeList.find(el => el.payType === PAY_TYPE_CHANNEL.ALIPAY)
    },
    // 符合直链条件下 网点面单绑定的收款账户 开通钱包 支付宝 微信 是否拦截
    isStraightChainOpenWalletCondition() {
      const { isHasAliPayPayType, isSiteWalletOpen, showWhichRechangeMode } = this
      return (
        (isHasAliPayPayType &&
          (([1, 3].includes(showWhichRechangeMode.mode) && isSiteWalletOpen) ||
            [5].includes(showWhichRechangeMode.mode))) ||
        (!isHasAliPayPayType && [1, 3, 5].includes(showWhichRechangeMode.mode))
      )
    },
    isStraightChainOrNotOpenWalletOrNotCondition() {
      const { isHasAliPayPayType, isSiteWalletOpen, showWhichRechangeMode } = this
      return !!(
        (isHasAliPayPayType &&
          ([2, 4, 6].includes(showWhichRechangeMode.mode) ||
            ([1, 3].includes(showWhichRechangeMode.mode) && !isSiteWalletOpen))) ||
        (!isHasAliPayPayType && [2, 4, 6].includes(showWhichRechangeMode.mode))
      )
    },
    showWhichRechangeMode() {
      const { mulSheetCheckedAccountArr, isSiteRechargeMode, isOverdraftSiteAmount } = this
      const isFlag = mulSheetCheckedAccountArr.find(el => !el.supportHeadquartersRecharge)
      const isFlagTwo = mulSheetCheckedAccountArr.find(el => !el.overdraftSiteAmount)
      if (isSiteRechargeMode === 2) {
        if (isFlag) {
          return { mode: 2 }
        }
        return { mode: 1 }
      }
      if (isSiteRechargeMode === 1) {
        if (isFlag) {
          return { mode: 4 }
        }
        return { mode: 3 }
      }
      if (isSiteRechargeMode === -1) {
        if (isFlagTwo) {
          return { mode: 6 }
        }
        return { mode: 5 }
      }
      return { mode: 6 }
    }
  },
  watch: {
    payTypeList: {
      handler(newValue, oldValue) {
        const newObj = newValue || []
        const oldObj = oldValue || []
        if (JSON.stringify(newObj) !== JSON.stringify(oldObj) && !this.isFirstLoad) {
          // console.log('-----payTypeList0:', newObj)
          this.validatePayType(newObj)
        }
        // const payList = JSON.parse(JSON.stringify(newValue))
      },
      immediate: true,
      deep: true
    },
    sheetAmount: {
      handler(newValue, oldValue) {
        const newObj = newValue || {}
        const oldObj = oldValue || {}
        if (JSON.stringify(newObj) !== JSON.stringify(oldObj) && !this.isFirstLoad) {
          // console.log('---sheetAmount')
          this.validatePayType(this.payTypeList)
        }
      },
      immediate: true,
      deep: true
    },
    payTyper: {
      handler(newValue, oldValue) {
        if (newValue !== oldValue && !this.isFirstLoad) {
          this.validatePayType(this.payTypeList)
        }
      },
      immediate: true,
      deep: true
    },
    isSiteAmountNotEnough: {
      handler(newValue, oldValue) {
        const that = this
        const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
        if (newValue !== oldValue && !this.isFirstLoad) {
          // console.log('---isSiteAmountNotEnough')
          mulSheetCheckedAccountArr.forEach(el => {
            that.setErrorTip(el)
          })
          const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
          this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)

          this.validatePayType(this.payTypeList)
        }
      },
      immediate: true,
      deep: true
    },
    mulSheetCheckedAccountArr: {
      handler(newValue, oldValue) {
        const newObj = newValue || {}
        const oldObj = oldValue || {}
        const that = this
        if (JSON.stringify(newObj) !== JSON.stringify(oldObj) && !that.isFirstLoad) {
          const list = JSON.parse(JSON.stringify(newObj))
          list.forEach(el => {
            that.setErrorTip(el)
          })
          const arr = JSON.parse(JSON.stringify(list))
          this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
        }
      },
      immediate: false,
      deep: true
    }
  },
  onLoad(options) {
    console.log('options', options)
    this.from = options.from || 'center'
    app.globalData.zcatTrack('批量充值下单页', '面单充值')
    this.options = options
    let title = '面单充值'
    if (this.isProxy) {
      title = '代客充值'
    }
    uni.setNavigationBarTitle({
      title
    })
  },
  onReady() {
    if (this.isProxy) {
      uni.setNavigationBarTitle({
        title: '代客充值'
      })
    }
  },
  async onShow() {
    app.globalData.zcatTrack('批量充值下单页', '下单页')
    // 判断是否登录
    await this.needLogin()
    if (this.loginStauts) {
      if (this.isFirstLoad) {
        this.payTyper = this.getDefaultPayType()
      }
      this.getNumList()
      this.queryDevice()
      this.queryCurrentMount()
      if (this.orderNo) {
        this.queryDetail()
      }
      setTimeout(() => {
        this.isFirstLoad = false
      }, 1000)
    }
  },
  onUnload() {
    this.orderNo = undefined
  },
  onShareAppMessage() {},
  methods: {
    ...mapMutations(['SET_MUL_SHEET_CHECKED_ACCOUNT', 'SET_MUL_PAY_PRICE_SITE']),
    // 登录判断
    async needLogin() {
      const loginRes = await this.$handleUserLogin(false)
      this.loginStauts = loginRes
    },
    changeSwitch() {
      this.isCommonCountSwitch = !this.isCommonCountSwitch
    },
    getDefaultPayType() {
      if (this.payTypeList && this.payTypeList.length > 0) {
        const item = this.payTypeList.filter(
          el =>
            el.status === 'enable' &&
            !this.getSiteAmountNotEnoughPayTypeStatus(el) &&
            !(el.payType === PAY_TYPE_CHANNEL.WALLET && this.isSalesmanNamePriceArr.length)
        )
        if (item && item.length > 0) {
          return item[0].payType
        }
      }
      return ''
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
    // 选中充值单位
    checkNum(value) {
      this.numListChecked = value
      this.numChecked = value
      this.numText = null

      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
      let tempItem = ''
      mulSheetCheckedAccountArr.forEach((item, index) => {
        let errorTips = ''
        let numText = ''
        let color = ''
        let sheetAmount = item.sheetAmount
        if (item.sheetAmount === '--' || (!item.sheetAmount && item.sheetAmount !== 0)) {
          sheetAmount = 0
        }
        if (parseInt(value) < item.minBuyCount) {
          errorTips = `购买数量不能低于${item.minBuyCount}个，如需调整请联系网点处理`
          numText = parseInt(value)
          color = '#F5242D'
        } else if (parseInt(value) > item.maxBuyCount) {
          errorTips = `今日购买额度剩余${item.maxBuyCount}单，如需提高购买额度请联系网点处理`
          numText = parseInt(value)
          color = '#F5242D'
        } else if (
          parseInt(item.maxAvailableStock) &&
          parseInt(value) + parseInt(sheetAmount) > item.maxAvailableStock
        ) {
          errorTips = `网点设置的最大可用库存余额上限是${item.maxAvailableStock}，请调整充值数量`
          numText = parseInt(value)
          color = '#F5242D'
        } else {
          numText = parseInt(value)
        }
        item.numText = numText
        item.errorTips = errorTips
        item.color = color
        if (item.isSiteCanPay === false) {
          tempItem = item
        }
        this.setErrorTip(item)
      })
      if (tempItem) {
        // const sheetItem = JSON.parse(JSON.stringify(tempItem))
        // sheetItem.statusCode = 10003
        // this.openDialog(10003, sheetItem, true)
        // this.showMsgAlert('网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值')
      }
      const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)

      this.getSiteAmountNotEnough()

      this.getAmount()
    },
    changeNum(index) {
      // #ifdef  MP-ALIPAY
      this.isInputFocus = false
      // #endif
      this.getSiteAmountNotEnough()
      if (index === 10) {
        this.checkErrorTip()
        // if (isErrorTwo) {
        // const sheetItem = JSON.parse(JSON.stringify(tempItem))
        // sheetItem.statusCode = 10003
        // this.openDialog(10003, sheetItem, true)
        // this.showMsgAlert('网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值')
        // }
        this.getAmount()
      } else {
        // let errorTips = ''
        // let numText = ''
        // let color = ''
        // const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
        // const item = mulSheetCheckedAccountArr[index]
        // if (item.numText) {
        //   let sheetAmount = item.sheetAmount
        //   if (item.sheetAmount === '--' || (!item.sheetAmount && item.sheetAmount !== 0)) {
        //     sheetAmount = 0
        //   }
        //   if (parseInt(item.numText) < item.minBuyCount) {
        //     errorTips = `购买数量不能低于${item.minBuyCount}个，如需调整请联系网点处理`
        //     numText = parseInt(item.numText)
        //     color = '#F5242D'
        //   } else if (parseInt(item.numText) > item.maxBuyCount) {
        //     errorTips = `今日购买额度剩余${item.maxBuyCount}单，如需提高购买额度请联系网点处理`
        //     numText = parseInt(item.numText)
        //     color = '#F5242D'
        //   } else if (
        //     parseInt(item.maxAvailableStock) &&
        //     parseInt(item.numText) + parseInt(sheetAmount) > item.maxAvailableStock
        //   ) {
        //     errorTips = `网点设置的最大可用库存余额上限是${item.maxAvailableStock}，请调整充值数量`
        //     numText = parseInt(item.numText)
        //     color = '#F5242D'
        //   }
        //   numText = parseInt(item.numText)
        // } else {
        //   errorTips = ''
        // }
        // item.numText = numText
        // item.errorTips = errorTips
        // item.color = color
        // this.setErrorTip(item)
        // // if (item.isSiteCanPay === false && !this.isHasAlertIng) {
        // // const sheetItem = JSON.parse(JSON.stringify(item))
        // // sheetItem.statusCode = 10003
        // // this.openDialog(10003, sheetItem, true)
        // // this.isHasAlertIng = true
        // // this.showMsgAlert('网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值')
        // // }
        // const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
        // this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
        // this.getSiteAmountNotEnough()
        this.checkErrorTip()
        this.getAmount()
      }
    },
    checkErrorTip() {
      let isError = false
      let isErrorTwo = false
      let tempItem = ''
      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
      mulSheetCheckedAccountArr.forEach((item, idex) => {
        let errorTips = ''
        let numText = ''
        let color = ''
        let sheetAmount = item.sheetAmount
        if (item.sheetAmount === '--' || (!item.sheetAmount && item.sheetAmount !== 0)) {
          sheetAmount = 0
        }
        if (item.numText) {
          if (parseInt(item.numText) < item.minBuyCount) {
            errorTips = `购买数量不能低于${item.minBuyCount}个，如需调整请联系网点处理`
            numText = parseInt(item.numText)
            isError = true
            color = '#F5242D'
          } else if (parseInt(item.numText) > item.maxBuyCount) {
            errorTips = `今日购买额度剩余${item.maxBuyCount}单，如需提高购买额度请联系网点处理`
            numText = parseInt(item.numText)
            isError = true
            color = '#F5242D'
          } else if (
            parseInt(item.maxAvailableStock) &&
            parseInt(item.numText) + parseInt(sheetAmount) > item.maxAvailableStock
          ) {
            errorTips = `网点设置的最大可用库存余额上限是${item.maxAvailableStock}，请调整充值数量`
            numText = parseInt(item.numText)
            color = '#F5242D'
            isError = true
          }
          numText = parseInt(item.numText)
        } else {
          errorTips = ''
        }
        item.numText = numText
        item.errorTips = errorTips
        item.color = color
        if (item.isSiteCanPay === false) {
          isErrorTwo = true
          tempItem = item
        }
        this.setErrorTip(item)
      })
      const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)

      this.getSiteAmountNotEnough()
      return { isError, isErrorTwo, tempItem }
    },
    inputFocus() {
      // #ifdef  MP-ALIPAY
      this.isInputFocus = true
      // #endif
    },
    clearNotNum(e, index) {
      const numText = e.detail.value
      if (index === 10) {
        this.$nextTick(() => {
          this.numListChecked = null
          this.numChecked = null
          this.numText = numText.replace(/[^0-9]/gi, '')
        })
        this.mulSheetCheckedAccountArr.forEach((item, index) => {
          Object.assign(item, {
            ...item,
            numText
          })
        })
      } else {
        const mulAccountArr = this.mulSheetCheckedAccountArr
        mulAccountArr[index].numText = numText.replace(/[^0-9]/gi, '')
        mulAccountArr[index].errorTips = ''
        const arr = JSON.parse(JSON.stringify(mulAccountArr))
        this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
      }
    },
    clearWaybill(index) {
      if (index === 10) {
        this.numText = ''
        this.numChecked = null
        this.numListChecked = null
        const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
        mulSheetCheckedAccountArr.forEach((item, index) => {
          item.numText = ''
          Object.assign(item, {
            ...item,
            numText: '',
            errorTips: ''
          })
          this.setErrorTip(item)
        })
        const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
        this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
        this.getSiteAmountNotEnough()
        this.getAmount()
      } else {
        const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
        mulSheetCheckedAccountArr.forEach((item, idex) => {
          if (idex === index) {
            item.numText = ''
            Object.assign(item, {
              ...item,
              numText: '',
              errorTips: ''
            })
          }
          this.setErrorTip(item)
        })
        const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
        this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
        this.getSiteAmountNotEnough()
        this.checkErrorTip()
        this.getAmount()
      }
    },
    setErrorTip(el) {
      const { isSiteAmountNotEnough, isProxy, isSettlementMode, isEleLoopEmptyCount } = this
      if (isSiteAmountNotEnough) {
        this.offLinePayTyper = ''
        if (PAY_TYPE.SPOT && !isSettlementMode && [1, 3, 5].includes(this.showWhichRechangeModeMethod(el).mode)) {
          el.errorTips = isProxy
            ? ''
            : `网点面单余额不足，只支持使用${this.platfrom === 'alipay' ? '支付宝支付' : '微信支付'}`
          el.color = isProxy ? '' : '#FF9900'
        } else {
          el.errorTips = '网点面单余额不足，无法充值'
          el.color = '#F5242D'
        }

        if (!Number.isNaN(el.numText) && (el.numText || parseInt(el.numText) === 0)) {
          let sheetAmount = el.sheetAmount
          if (el.sheetAmount === '--' || (!el.sheetAmount && el.sheetAmount !== 0)) {
            sheetAmount = 0
          }
          if (parseInt(el.numText) < el.minBuyCount) {
            el.errorTips = `购买数量不能低于${el.minBuyCount}个，如需调整请联系网点处理`
            el.color = '#F5242D'
          } else if (parseInt(el.numText) > el.maxBuyCount) {
            el.errorTips = `今日购买额度剩余${el.maxBuyCount}单，如需提高购买额度请联系网点处理`
            el.color = '#F5242D'
          } else if (
            parseInt(el.maxAvailableStock) &&
            parseInt(el.numText) + parseInt(sheetAmount) > el.maxAvailableStock
          ) {
            el.errorTips = `网点设置的最大可用库存余额上限是${el.maxAvailableStock}，请调整充值数量`
            el.color = '#F5242D'
          }
        }
      } else {
        this.offLinePayTyper = 1
        if (!Number.isNaN(el.numText) && (el.numText || parseInt(el.numText) === 0)) {
          let sheetAmount = el.sheetAmount
          if (el.sheetAmount === '--' || (!el.sheetAmount && el.sheetAmount !== 0)) {
            sheetAmount = 0
          }
          if (parseInt(el.numText) < el.minBuyCount) {
            el.errorTips = `购买数量不能低于${el.minBuyCount}个，如需调整请联系网点处理`
            el.color = '#F5242D'
          } else if (parseInt(el.numText) > el.maxBuyCount) {
            el.errorTips = `今日购买额度剩余${el.maxBuyCount}单，如需提高购买额度请联系网点处理`
            el.color = '#F5242D'
          } else if (
            parseInt(el.maxAvailableStock) &&
            parseInt(el.numText) + parseInt(sheetAmount) > el.maxAvailableStock
          ) {
            el.errorTips = `网点设置的最大可用库存余额上限是${el.maxAvailableStock}，请调整充值数量`
            el.color = '#F5242D'
          }
        } else {
          el.errorTips = ''
          el.color = ''
        }
      }
    },
    getSiteAmountNotEnough() {
      const totalCount = this.accumulateEleInputCount(this.mulSheetCheckedAccountArr)
      if (!this.isSiteAmount || Number.isNaN(this.isSiteAmount)) {
        this.isSiteAmountNotEnough = true
      } else if (!totalCount || Number.isNaN(totalCount)) {
        this.isSiteAmountNotEnough = false
      } else {
        this.isSiteAmountNotEnough = !!(Number(totalCount) > Number(this.isSiteAmount))
      }
    },
    // 获取应付金额
    async getAmount() {
      let isHasQuantity = true
      const rechargeFeeList = this.mulSheetCheckedAccountArr.map(item => {
        if (
          !item.numText ||
          item.errorTips.indexOf('购买数量不能低于') !== -1 ||
          item.errorTips.indexOf('购买数量不能高于') !== -1 ||
          item.errorTips.indexOf('网点设置的最大可用库存余额上限是') !== -1
        ) {
          isHasQuantity = false
        }
        return {
          electronicAccount: item.eleNo,
          siteCode: item.siteCode,
          quantity: item.numText || Number(item.numText) === 0 ? item.numText.toString() : ''
        }
      })
      console.log('--0')

      if (
        (!this.payTyper && !this.isSettlementMode) ||
        (!this.offLinePayTyper && this.isSettlementMode) ||
        !isHasQuantity ||
        !this.mulSheetCheckedAccountArr ||
        !this.mulSheetCheckedAccountArr.length
      ) {
        console.log('--1')
        this.sheetAmount = {}
        this.mulSheetCheckedAccountArr.forEach((item, index) => {
          Object.assign(item, {
            ...item,
            totalFee: null
          })
        })
        return
      }
      console.log('--2')
      const params = {
        payType: this.isSettlementMode ? 13 : this.payTyper,
        rechargeFeeList
      }

      if (this.isProxy) {
        params.rechargeScene = 'proxy'
      }
      const res = await listPayFeeApi(params)
      if (res.status && res.result) {
        const result = res.result
        const electronicRechargeFee = result.electronicRechargeFee || []
        this.sheetAmount = result
        this.mulSheetCheckedAccountArr.forEach((item, index) => {
          Object.assign(item, {
            ...item,
            unitPriceNew: electronicRechargeFee[index].unitPrice,
            unitPrice: electronicRechargeFee[index].unitPrice,
            quantity: electronicRechargeFee[index].quantity,
            payFee: electronicRechargeFee[index].payFee,
            originalServiceFee: electronicRechargeFee[index].originalServiceFee,
            serviceFee: electronicRechargeFee[index].serviceFee,
            totalFee: electronicRechargeFee[index].totalFee,
            transFeePayerType: electronicRechargeFee[index].transFeePayerType
          })
        })
      } else {
        this.sheetAmount = {}
        this.mulSheetCheckedAccountArr.forEach((item, index) => {
          Object.assign(item, {
            ...item,
            totalFee: null
          })
        })
        showTip(res.message || '网络异常，请稍后重试')
      }
    },
    // 判断item.status === 'enable'时 是否网点余额不足，走逻辑判断支付方式是否可用
    getSiteAmountNotEnoughPayTypeStatus(item) {
      const { isSiteAmountNotEnough, isOverdraftSiteAmount, showWhichRechangeMode, isSiteWalletOpen } = this
      if (!isSiteAmountNotEnough) return false
      if (
        isSiteAmountNotEnough &&
        (item.payType === PAY_TYPE_CHANNEL.PRWALLET ||
          item.payType === PAY_TYPE_CHANNEL.WALLET ||
          item.payType === PAY_TYPE_CHANNEL.SETTLEMENTMODE)
      ) {
        return true
      }

      if (
        isSiteAmountNotEnough &&
        !this.isSettlementMode &&
        ((item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
          (([1, 3].includes(showWhichRechangeMode.mode) && isSiteWalletOpen) ||
            [5].includes(showWhichRechangeMode.mode))) ||
          (item.payType === PAY_TYPE_CHANNEL.WEIXIN && [1, 3, 5].includes(showWhichRechangeMode.mode)))
      ) {
        return false
      }

      return true
    },
    // 判断是否余额不足
    getPayTypeStatus(item) {
      const { sheetAmount } = this
      const balance = item.balance || 0
      return (
        (item.payType === PAY_TYPE_CHANNEL.PRWALLET || item.payType === PAY_TYPE_CHANNEL.WALLET) &&
        item.status === 'enable' &&
        sheetAmount.hasOwnProperty('totalFee') &&
        (!item.balance || Number(sheetAmount.totalFee) > Number(balance))
      )
    },
    // 累计面单数量
    accumulateEleInputCount(arr) {
      const totalCount = arr.reduce((prev, next) => {
        let numText = 0
        if ((next && !next.numText) || Number.isNaN(next.numText)) {
          numText = 0
        } else {
          numText = Number(next.numText)
        }
        return prev + numText
      }, 0)
      return totalCount || 0
    },
    async validatePayType(payTypeList) {
      let isBalanceSmallPayType = false
      let isSiteAmountsNotEnough = false
      let tempPayTypeData = JSON.parse(JSON.stringify(payTypeList))
      const mulPayPriceSiteArr = JSON.parse(JSON.stringify(this.mulPayPriceSiteArr))
      const payPriceSite = mulPayPriceSiteArr.length ? mulPayPriceSiteArr[0] : {}
      tempPayTypeData = tempPayTypeData.map(ele => {
        if (ele.payType === PAY_TYPE_CHANNEL.PRWALLET || ele.payType === PAY_TYPE_CHANNEL.WALLET) {
          if (ele && ele.status === 'enable') {
            const balance = ele.balance || 0
            if (this.sheetAmount.hasOwnProperty('totalFee') && Number(balance) < Number(this.sheetAmount.totalFee)) {
              ele.balanceIsNotEnough = true
              if (this.payTyper === ele.payType) {
                isBalanceSmallPayType = true
              }
            } else {
              ele.balanceIsNotEnough = false
            }
          }
        }
        let siteAmountsNotEnough = false
        if (ele && ele.status === 'enable') {
          if (this.getSiteAmountNotEnoughPayTypeStatus(ele)) {
            siteAmountsNotEnough = true
            if (this.payTyper === ele.payType) {
              isSiteAmountsNotEnough = true
            }
          } else {
            siteAmountsNotEnough = false
          }
        } else {
          siteAmountsNotEnough = false
        }

        return { ...ele, siteAmountsNotEnough }
      })
      // console.log('----tempPayTypeData:', tempPayTypeData)
      // console.log('----isSiteAmountsNotEnough:', isSiteAmountsNotEnough)
      // console.log('----isBalanceSmallPayType:', isBalanceSmallPayType)
      payPriceSite.payTypeList = tempPayTypeData
      const payPrices = JSON.parse(JSON.stringify(mulPayPriceSiteArr))
      this.SET_MUL_PAY_PRICE_SITE(payPrices)
      // 钱包、预支付钱包不满足
      if (isBalanceSmallPayType || isSiteAmountsNotEnough) {
        // 是否有可支付的方式
        let isHas = false
        for (let index = 0; index < tempPayTypeData.length; index++) {
          const element = tempPayTypeData[index]
          // 网点余额不足
          if (
            ((element.status === 'enable' &&
              ![PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
              !this.getSiteAmountNotEnoughPayTypeStatus(element)) ||
              (element.status === 'enable' &&
                [PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
                element.balanceIsNotEnough === false &&
                !this.getSiteAmountNotEnoughPayTypeStatus(element))) &&
            !(element.payType === PAY_TYPE_CHANNEL.WALLET && this.isSalesmanNamePriceArr.length)
          ) {
            isHas = true
            this.payTyper = element.payType
            // eslint-disable-next-line no-await-in-loop
            await this.getAmount()
            break
          }
        }
        if (!isHas) {
          this.payTyper = ''
          // await this.getAmount()
        }
      }
      if (!this.payTyper) {
        // 是否有可支付的方式
        let isHas = false
        if (this.payTypeList && this.payTypeList.length > 0) {
          for (let index = 0; index < tempPayTypeData.length; index++) {
            const element = tempPayTypeData[index]
            // 网点余额不足
            if (
              ((element.status === 'enable' &&
                ![PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
                !this.getSiteAmountNotEnoughPayTypeStatus(element)) ||
                (element.status === 'enable' &&
                  [PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
                  element.balanceIsNotEnough === false &&
                  !this.getSiteAmountNotEnoughPayTypeStatus(element))) &&
              !(element.payType === PAY_TYPE_CHANNEL.WALLET && this.isSalesmanNamePriceArr.length)
            ) {
              isHas = true
              this.payTyper = element.payType
              // eslint-disable-next-line no-await-in-loop
              await this.getAmount()
              break
            }
          }
        }
        if (!isHas) {
          this.payTyper = ''
        }
      }
      // console.log('-----payPriceSite:', this.mulPayPriceSiteArr)
    },

    queryDevice() {
      if (!this.deviceId) {
        const info = uni.getSystemInfoSync()
        if (info && info.deviceId) {
          this.deviceId = info.deviceId || ''
        }
        const loginMobile = getApp().globalData.store.getters.mobile || ''
        this.loginMobile = loginMobile
        const code = this.deviceId + this.loginMobile
        const buyAgreementCode = uni.getStorageSync('BUYAGREEMENT') || ''
        if (buyAgreementCode === code) {
          this.agreementChecked = true
        } else {
          this.agreementChecked = false
        }
      }
    },
    choiceAgreement() {
      this.agreementChecked = !this.agreementChecked
      if (this.agreementChecked) {
        const code = this.deviceId + this.loginMobile
        uni.setStorageSync('BUYAGREEMENT', code)
      } else {
        uni.setStorageSync('BUYAGREEMENT', '')
      }
    },
    agreeAgreement() {
      this.agreementChecked = true
      const code = this.deviceId + this.loginMobile
      uni.setStorageSync('BUYAGREEMENT', code)
    },
    // 弹出购买协议
    agreementOpen() {
      this.$refs.agreement.open()
    },
    deleteSheetItem(item, index) {
      const that = this
      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
      if (mulSheetCheckedAccountArr && mulSheetCheckedAccountArr.length === 1) {
        showTip('需至少保留一个面单', '', 2000)
        return
      }
      const mulPayPriceSiteArr = this.mulPayPriceSiteArr
      mulSheetCheckedAccountArr.splice(index, 1)
      mulPayPriceSiteArr.splice(index, 1)
      const arr = JSON.parse(JSON.stringify(mulSheetCheckedAccountArr))
      const payPrices = JSON.parse(JSON.stringify(mulPayPriceSiteArr))
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(arr)
      this.SET_MUL_PAY_PRICE_SITE(payPrices)
      this.getSiteAmountNotEnough()
      if ((!this.payTyper && !this.isSettlementMode) || (!this.offLinePayTyper && this.isSettlementMode)) {
        setTimeout(() => {
          that.validatePayType(that.payTypeList)
        }, 400)
      } else {
        that.checkErrorTip()
        that.getAmount()
      }

      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (lastPage) {
        lastPage.$vm && lastPage.$vm.regainSelectSheet(item)
      }
    },
    // 清空列表
    clearSheetList() {
      this.SET_MUL_SHEET_CHECKED_ACCOUNT([])
      this.SET_MUL_PAY_PRICE_SITE([])
      this.getAmount()
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      // console.log('----lastPage0:', lastPage)
      if (lastPage) {
        // console.log('----lastPage1:')
        lastPage.$vm && lastPage.$vm.clearSelectSheet()
      }
    },
    // 立即充值判断条件
    judgingConditions() {
      let flag = true
      let msg = ''
      if (this.mulSheetCheckedAccountArr.length === 0) {
        showTip('请先选择要充值的面单账号', '', 2000)
        return false
      }
      if (
        (!this.isSettlementMode && (this.payTyper <= 0 || this.payTyper === '')) ||
        (this.isSettlementMode && (this.offLinePayTyper <= 0 || this.offLinePayTyper === ''))
      ) {
        showTip('请选择支付方式后再提交', '', 2000)
        return false
      }
      // 核对全面面单是否符合最大最小值
      if (this.checkErrorTip().isError) {
        showTip('购买数量不能小于最小值，大于最大值或大于网点设置的最大可用库存余额上限', '', 2000)
        return false
      }
      for (let index = 0; index < this.mulSheetCheckedAccountArr.length; index++) {
        const element = this.mulSheetCheckedAccountArr[index]
        if (!element.siteCode) {
          msg = '请选择合作网点'
          flag = false
          break
        }
        if (!element || !element.eleNo) {
          msg = '请选择要充值的面单账号'
          flag = false
          break
        }
        if (!element.shopName) {
          msg = '请选择要充值的店铺'
          flag = false
          break
        }
        if (
          element.errorTips.indexOf('购买数量不能低于') !== -1 ||
          element.errorTips.indexOf('购买数量不能高于') !== -1 ||
          element.errorTips.indexOf('网点设置的最大可用库存余额上限') !== -1
        ) {
          msg = '购买数量不能小于最小值，大于最大值或大于网点设置的最大可用库存余额上限'
          flag = false
          break
        }
        if (!element.numText) {
          msg = '请输入充值数量'
          flag = false
          break
        }
        if (
          (element.settlementMode === PAY_TYPE.OFFLINEMONTHLY && !(element.unitPrice || element.unitPrice === 0)) ||
          (element.settlementMode === PAY_TYPE.SPOT &&
            !((this.isProxy !== 'proxy' && element.unitPrice) || (this.isProxy === 'proxy' && element.siteUnitPrice)))
        ) {
          msg = '报价不能为空，请重新选择电子面单获取报价'
          flag = false
          break
        }
        // if (element.unitPrice !== element.unitPriceNew) {
        //   msg = '页面太久未刷新，请返回上一页重新下单'
        //   flag = false
        //   break
        // }
      }

      if (!flag) {
        showTip(msg, '', 2000)
        return false
      }
      if (!this.agreementChecked) {
        showTip('请同意充值购买协议', '', 2000)
        flag = false
        return false
      }
      if (
        !this.sheetAmount ||
        (this.isSettlementMode && !(this.sheetAmount.totalFee || this.sheetAmount.totalFee === 0)) ||
        (!this.isSettlementMode && !this.sheetAmount.totalFee)
      ) {
        showTip('正在获取费用明细...', '', 2000)
        flag = false
        return false
      }
      return flag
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
        bindToken: walletRes.result.walletBindToken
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
              showTip('开通成功！', '', 2000)
              break
            case '6001':
            case '6002':
            case '7002':
              showTip('开通失败，请重试！', '', 2000)
              break
          }
        },
        fail: () => {
          showTip('开通失败，请重试！', '', 2000)
        }
      })
    },
    // 立即充值
    onPay: debounce(function() {
      app.globalData.zcatTrack('批量充值下单页', '提交按钮')
      const flag = this.judgingConditions()
      if (flag) {
        // 判断条件成立
        this.payTypePay()
      }
    }, 300),
    payTypePay() {
      if (this.paySwitch) {
        this.paySwitch = false
        uni.showLoading()
        if (this.isSettlementMode) {
          uni.hideLoading()
          this.settlementModeTwoConfirm()
          return
        }

        if (this.payTyper === PAY_TYPE_CHANNEL.WALLET) {
          this.onWalletPay()
          return
        }

        if (this.platfrom === 'alipay') {
          this.onPayAlipay()
        }
      }
    },
    // 下月结单
    async onSettlementMode() {
      const that = this
      const rechargeElectronicAccountList = this.mulSheetCheckedAccountArr.map(item => {
        return {
          electronicAccount: item.eleNo, // 电子面单账号
          siteCode: item.siteCode, // 网点code
          quantity: item.numText ? Number(item.numText) : null, // 数量
          price: item.unitPrice || item.unitPrice === 0 ? item.unitPrice.toString() : null // 单价
        }
      })
      const orderRes = await batchCreateRechargeOrderApi({ rechargeElectronicAccountList })
      if (orderRes.status && orderRes.result) {
        uni.hideLoading()
        if ([201, 202].indexOf(orderRes.statusCode) !== -1) {
          showTip(orderRes.message || '下单成功', '', 2000)
        }
        app.globalData.zcatTrack('线下月结批量下业务单', orderRes.result)
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: 13 })
        if (payRes.status) {
          that.paySwitch = true
          that.clearSheetList()
          that.toBuySheetHistory()
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.paySwitch = true
          that.inProgressOrder(payRes.message)
        } else {
          that.paySwitch = true
          showTip(payRes.message, '', 2000)
        }
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 136) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 118) {
        uni.hideLoading()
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
        console.log('---33')
        that.paySwitch = true
        uni.hideLoading()
        showTip(orderRes.message, '', 2000)
      }
    },
    // 钱包 - 充值逻辑
    async onWalletPay() {
      const that = this
      const rechargeElectronicAccountList = this.mulSheetCheckedAccountArr.map(item => {
        return {
          electronicAccount: item.eleNo, // 电子面单账号
          siteCode: item.siteCode, // 网点code
          quantity: item.numText ? Number(item.numText) : null, // 数量
          price: item.unitPrice || item.unitPrice === 0 ? item.unitPrice.toString() : null // 单价
        }
      })
      const orderRes = await batchCreateRechargeOrderApi({ rechargeElectronicAccountList })
      if (orderRes.status && orderRes.result) {
        this.orderNo = orderRes.result
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: this.payTyper })
        that.paySwitch = true
        if (payRes.status) {
          this.loadUrl = payRes.result.nonceStr
          console.log('payRes=======', payRes.result.nonceStr)
          uni.navigateTo({
            url: `/pagesActivity/openCasher/openCasher?url=${encodeURIComponent(payRes.result.nonceStr)}`
          })
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.inProgressOrder(payRes.message)
        } else {
          uni.showToast({
            title: payRes.message,
            icon: 'none',
            mask: true
          })
        }
        uni.hideLoading({
          noConflict: true
        })
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 136) {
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
    // 支付宝 - 充值逻辑
    onPayAlipay() {
      const that = this
      const params = {
        channel: 'alipayMiniProgram'
      }
      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr || []
      const eleNoList = mulSheetCheckedAccountArr.map(el => el.eleNo).filter(ins => !!ins) || []
      if (eleNoList && eleNoList.length) {
        params.electronicAccountList = eleNoList
        params.siteCode = mulSheetCheckedAccountArr[0]?.siteCode
      }
      // 判断是否开通钱包和代扣
      wxLogin().then(async res => {
        params.authCode = res.authCode
        const xToken = dto?.getUserDto?.xToken
        if (xToken) {
          params.orderUserToken = xToken
        }
        const walletRes = await getAlipayWalletValidateContractSubjectApi(params)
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
      const rechargeElectronicAccountList = this.mulSheetCheckedAccountArr.map(item => {
        return {
          electronicAccount: item.eleNo, // 电子面单账号
          siteCode: item.siteCode, // 网点code
          quantity: item.numText ? Number(item.numText) : null, // 数量
          price: item.unitPrice ? item.unitPrice.toString() : null // 单价
        }
      })
      const params = {
        rechargeElectronicAccountList
      }
      if (this.isProxy) {
        params.rechargeScene = 'proxy'
      }
      const orderRes = await batchCreateRechargeOrderApi(params)
      if (orderRes.status && orderRes.result) {
        app.globalData.zcatTrack('支付宝小程序批量下业务单', this.authCode, orderRes.result)
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: 7 })
        if (payRes.status && payRes.result) {
          app.globalData.zcatTrack('支付宝小程序批量下交易单', this.authCode, payRes.result.nonceStr)
          // #ifdef MP-ALIPAY
          my.tradePay({
            orderStr: payRes.result.nonceStr,
            success: res => {
              that.paySwitch = true
              uni.hideLoading()
              if (res.resultCode === '9000') {
                showTip('支付成功', '', 2000)
              } else {
                showTip('支付失败，请重试', '', 2000)
              }
              that.clearSheetList()
              that.toBuySheetHistory()
            },
            fail: err => {
              that.paySwitch = true
              uni.hideLoading()
              showTip('支付失败，请重试', '', 2000)
              that.clearSheetList()
              that.toBuySheetHistory()
            }
          })
          // #endif
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.paySwitch = true
          uni.hideLoading()
          that.inProgressOrder(payRes.message)
        } else {
          that.paySwitch = true
          uni.hideLoading()
          showTip(payRes.message, '', 2000)
        }
      } else if (!orderRes.status && orderRes.statusCode === 501) {
        that.inProgressOrder(orderRes.message)
      } else if (!orderRes.status && orderRes.statusCode === 136) {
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
        showTip(orderRes.message, '', 2000)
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
            that.clearSheetList()
            that.toBuySheetHistory()
          }
        }
      })
    },
    // 跳转充值记录
    toBuySheetHistory() {
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (
        lastPage &&
        (lastPage.route === 'pagesPackage/center/page/buySheetHistory/index' ||
          (lastPage.$page && lastPage.$page.fullPath === '/pagesPackage/center/page/buySheetHistory/index'))
      ) {
        uni.navigateBack({
          delta: 1
        })
        return
      }

      uni.navigateBack({
        delta: 1
      })
      setTimeout(() => {
        uni.navigateTo({
          url: this.$urls.CHARGERECORDS
        })
      }, 800)
    },
    // 二次确认月结弹窗
    settlementModeTwoConfirm() {
      let numTextTotal = 0
      this.mulSheetCheckedAccountArr.forEach(item => {
        numTextTotal += Number(item.numText)
      })
      this.totalChargeCount = numTextTotal
      this.totalSheetCount = Number(this.mulSheetCheckedAccountArr.length)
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
    async queryCurrentMount() {
      const that = this
      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
      for (let index = 0; index < mulSheetCheckedAccountArr.length; index++) {
        const element = mulSheetCheckedAccountArr[index]
        if (element.sheetAmount === '--' || (!element.sheetAmount && element.sheetAmount !== 0)) {
          // eslint-disable-next-line no-await-in-loop
          const result = await that.getQueryBalance(element)
          element.sheetAmount = result.sheetAmount || result.sheetAmount === 0 ? result.sheetAmount : '--'
        }
        element.isLoadingSingleSheetAmount = false
      }
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(JSON.parse(JSON.stringify(mulSheetCheckedAccountArr)))
    },
    async refreshSheetAmount(row, index) {
      const sleep = millisecond => {
        return new Promise(resolve => {
          setTimeout(() => {
            resolve()
          }, millisecond)
        })
      }
      const that = this
      const mulSheetCheckedAccountArr = this.mulSheetCheckedAccountArr
      const item = mulSheetCheckedAccountArr[index]
      item.isLoadingSingleSheetAmount = true
      this.SET_MUL_SHEET_CHECKED_ACCOUNT(JSON.parse(JSON.stringify(mulSheetCheckedAccountArr)))
      await sleep(1000)
      try {
        const result = await that.getQueryBalance(row)
        item.sheetAmount = result.sheetAmount || result.sheetAmount === 0 ? result.sheetAmount : '--'
        item.isLoadingSingleSheetAmount = false
        this.SET_MUL_SHEET_CHECKED_ACCOUNT(JSON.parse(JSON.stringify(mulSheetCheckedAccountArr)))
      } catch (error) {
        item.sheetAmount = '--'
        item.isLoadingSingleSheetAmount = false
        this.SET_MUL_SHEET_CHECKED_ACCOUNT(JSON.parse(JSON.stringify(mulSheetCheckedAccountArr)))
      }
    },
    getQueryBalance(row) {
      const postData = {
        electronicAccount: row?.eleNo,
        siteCode: row?.siteCode,
        expressNo: 'ZTO'
      }
      return new Promise((resolve, reject) => {
        queryBalanceApi(postData)
          .then(res => {
            if (res.status && res.result) {
              resolve(res.result)
              return
            }
            resolve({})
          })
          .catch(err => {
            resolve({})
          })
      })
    },
    showMsgAlert(tips) {
      const that = this
      if (that.isHasAlertIng) return
      that.isHasAlertIng = true
      uni.showModal({
        title: '温馨提示',
        content: tips || '',
        confirmText: '我知道了',
        showCancel: false,
        confirmColor: '#006aff',
        success(res) {
          that.$nextTick(() => {
            that.isHasAlertIng = false
          })
          if (res.confirm) {
          } else if (res.cancel) {
          }
        }
      })
    },
    onChangePayType(item) {
      let flag = true
      let tips = ''
      if (item.status !== 'enable') {
        if (item.status === 'siteNoAccount' || item.status === 'salesmanNoAccount') {
          const mulSheetCheckedAccountArr = JSON.parse(JSON.stringify(this.mulSheetCheckedAccountArr))
          const sheetItem = mulSheetCheckedAccountArr.length ? mulSheetCheckedAccountArr[0] : {}
          sheetItem.tip = item.tip
          sheetItem.status = item.status
          this.openPayTypeDialog(sheetItem)
          return
        }
        if (item.payType === PAY_TYPE_CHANNEL.WALLET && this.isSalesmanNamePriceArr.length) {
          const pinEleNo = this.isSalesmanNamePriceArr.map(el => el.eleNo).join('、') || ''
          // console.log('----002:', pinEleNo)
          this.showMsgAlert(`面单【${pinEleNo}】不支持管家钱包支付`)
          return
        }
        tips = item.tip
        flag = false
        if (!flag) {
          this.showMsgAlert(tips)
          return
        }
      } else if (item.status === 'enable' && item.payType === PAY_TYPE_CHANNEL.WALLET && !!item.balanceIsNotEnough) {
        // console.log('----onChangePayType1:')
        tips = '管家钱包余额不足'
        flag = false
      } else if (item.status === 'enable' && item.payType === PAY_TYPE_CHANNEL.PRWALLET && !!item.balanceIsNotEnough) {
        tips = '当前预付款钱包余额不足，请充值后使用'
        flag = false
      }

      let flagThree = true
      let tipsThree = ''
      if (item.status === 'enable' && item.payType === PAY_TYPE_CHANNEL.WALLET && this.isSalesmanNamePriceArr.length) {
        const pinEleNo = this.isSalesmanNamePriceArr.map(el => el.eleNo).join('、') || ''
        tipsThree = `面单【${pinEleNo}】不支持管家钱包支付`
        flagThree = false
      }
      if (!flagThree) {
        this.showMsgAlert(tipsThree)
        return
      }

      let flagTwo = true
      let tipsTwo = ''
      if (
        item.status === 'enable' &&
        item.payType === PAY_TYPE_CHANNEL.PRWALLET &&
        item.siteAmountsNotEnough &&
        !this.isSettlementMode &&
        [1, 3, 5].includes(this.showWhichRechangeMode.mode)
      ) {
        tipsTwo = '网点面单余额不足时，不支持用预付款钱包支付'
        flagTwo = false
      } else if (
        item.status === 'enable' &&
        item.payType === PAY_TYPE_CHANNEL.WALLET &&
        item.siteAmountsNotEnough &&
        !this.isSettlementMode &&
        [1, 3, 5].includes(this.showWhichRechangeMode.mode)
      ) {
        tipsTwo = '网点面单余额不足时，不支持用管家钱包支付'
        flagTwo = false
      }
      if (
        item.status === 'enable' &&
        this.isSiteAmountNotEnough &&
        item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
        !this.isSettlementMode &&
        [1, 3].includes(this.showWhichRechangeMode.mode) &&
        !this.isSiteWalletOpen
      ) {
        // 网点的面单对应的收款账号未开通钱包
        const mulSheetCheckedAccountArr = JSON.parse(JSON.stringify(this.mulSheetCheckedAccountArr))
        let sheetItem = mulSheetCheckedAccountArr.length ? mulSheetCheckedAccountArr[0] : {}
        const walletSheet = mulSheetCheckedAccountArr.find(el =>
          (el.payTypeList || []).find(
            ins => ins.payType === PAY_TYPE_CHANNEL.ALIPAY && !ins?.extend?.aliPayHeadquartersWalletOpen
          )
        )
        if (walletSheet) {
          sheetItem = walletSheet
        }
        console.log('------sheetItemsheetItem:', sheetItem)
        sheetItem.statusCode = 10004
        this.openDialog(10004, sheetItem, true)
        // this.showMsgAlert('网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值')
        return
      }

      if (
        item.status === 'enable' &&
        this.isSiteAmountNotEnough &&
        ((!this.isSettlementMode && [2, 4, 6].includes(this.showWhichRechangeMode.mode)) || this.isSettlementMode)
      ) {
        const mulSheetCheckedAccountArr = JSON.parse(JSON.stringify(this.mulSheetCheckedAccountArr))
        const sheetItem = mulSheetCheckedAccountArr.length ? mulSheetCheckedAccountArr[0] : {}
        sheetItem.statusCode = 10003
        this.openDialog(10003, sheetItem, true)
        // this.showMsgAlert('网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值')
        return
      }

      if (!flagTwo) {
        this.showMsgAlert(tipsTwo)
        return
      }

      if (!flag) {
        this.showMsgAlert(tips)
        return
      }

      if (this.payTyper === item.payType) return
      this.payTyper = item.payType
      this.getAmount()
    },
    onChangeOffLinePayType() {
      // let tips = ''
      let flag = true
      if (this.isSettlementMode) {
        if (!this.offLinePayTyper) {
          // tips = '网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值'
          flag = false
        }
      } else if (!this.payTyper) {
        // tips = '网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值'
        flag = false
      }
      if (!flag) {
        const mulSheetCheckedAccountArr = JSON.parse(JSON.stringify(this.mulSheetCheckedAccountArr))
        const sheetItem = mulSheetCheckedAccountArr.length ? mulSheetCheckedAccountArr[0] : {}
        sheetItem.statusCode = 10003
        this.openDialog(10003, sheetItem, true)
        // this.showMsgAlert(tips)
      }
    },
    // 查询支付是否成功
    queryDetail() {
      const that = this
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
            setTimeout(() => {
              showTip('支付成功', '', 2000)
            }, 1000)
            that.clearSheetList()
            this.toBuySheetHistory()
          } else if (result.status === 1) {
            // 支付成功后清空页面数据
            setTimeout(() => {
              showTip('支付失败，请重试', '', 2000)
            }, 1000)
            that.clearSheetList()
            this.toBuySheetHistory()
          }
        } else {
          setTimeout(() => {
            showTip('支付失败，请重试', '', 2000)
          }, 1000)
          that.clearSheetList()
          that.toBuySheetHistory()
        }
        this.orderNo = undefined
      })
    },
    showWhichRechangeModeMethod(sheetItem) {
      const sheet = JSON.parse(JSON.stringify(sheetItem))
      if (sheet.siteRechargeMode === 2) {
        if (sheet.supportHeadquartersRecharge) {
          return { mode: 1 }
        }
        return { mode: 2 }
      }
      if (sheet.siteRechargeMode === 1) {
        if (sheet.supportHeadquartersRecharge) {
          return { mode: 3 }
        }
        return { mode: 4 }
      }
      if (sheet.siteRechargeMode === -1 && sheet.overdraftSiteAmount) {
        return { mode: 5 }
      }
      return { mode: 6 }
    }
  }
}
</script>
<style lang="scss" scoped>
@import 'mulCreateOrder';
</style>
