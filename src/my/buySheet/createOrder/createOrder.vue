<template>
  <view class="sheet" :class="isActivityWitch && mfaGrayV3 && isWeiXin ? 'createwrappad' : ''">
    <zto-year-activity-banner
      :pro="pageName"
      :isVisible="isActivityWitch"
      :mfaGrayV3="mfaGrayV3"
      @closed="closedBanner"
      @goLottery="goLottery"
    ></zto-year-activity-banner>
    <view class="sheet-form">
      <view class="sheet-form-list">
        <view class="sheet-form-item">
          <view class="sheet-type">
            <view class="type-title">面单账号</view>
            <view class="type-value flex-c" :class="{ gray: !sheetCheckedAccount.eleNo }">
              <view class="type-value-txt facesheettext">{{
                sheetCheckedAccount.eleNo ? sheetCheckedAccount.eleNo : '请选择面单账号'
              }}</view>
            </view>
          </view>
          <view v-if="contractSubject" class="sheet-type">
            <view class="type-title">合同主体</view>
            <view class="type-value flex-c">
              <view class="type-value-txt">{{ contractSubject }}</view>
            </view>
          </view>
          <view class="sheet-type">
            <view class="type-title">绑定店铺</view>
            <view class="type-value flex-c" :class="{ gray: !sheetCheckedAccount.shopName }">
              <view class="type-value-txt">{{
                sheetCheckedAccount.shopName ? sheetCheckedAccount.shopName : '请选择绑定店铺'
              }}</view>
            </view>
          </view>
          <view class="sheet-type">
            <view class="type-title">合作网点</view>
            <view class="type-value flex-c" :class="{ gray: !sheetCheckedAccount.siteName }">
              <view class="type-value-txt">{{
                sheetCheckedAccount.siteCode ? sheetCheckedAccount.siteName : '请选择合作网点'
              }}</view>
            </view>
          </view>
        </view>
      </view>
      <!-- 面单报价 -->
      <view class="sheet-type">
        <view class="type-title">面单单价</view>
        <view v-if="!isSettlementMode" class="type-value" :class="{ gray: !payPriceSite.unitPrice }"
          >{{ payPriceSite.unitPrice ? payPriceSite.unitPrice : '-' }}元/单</view
        >
        <view v-if="isSettlementMode" class="type-value">
          {{ payPriceSite.unitPrice || payPriceSite.unitPrice === 0 ? payPriceSite.unitPrice : '-' }}元/单 (线下结算)
        </view>
      </view>
      <view class="sheet-type">
        <view class="type-title">面单余额</view>
        <view class="type-value flex-c" @tap="refreshSheetAmount(payPriceSite)"
          >{{ payPriceSite.sheetAmount || payPriceSite.sheetAmount === 0 ? payPriceSite.sheetAmount : '--' }}
          <image
            class="refresh2"
            :class="payPriceSite.isLoadingSingleSheetAmount ? 'circle' : ''"
            src="https://fscdn.zto.com/fs41/M00/97/10/CgRReWaxxbCAYwxLAAAFN_lapHU395.png"
            mode="aspectFit"
        /></view>
      </view>
      <view
        class="sheet-type last linefeed"
        :class="{
          notclick:
            ((payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY &&
              !payPriceSite.unitPrice &&
              payPriceSite.unitPrice !== 0) ||
              (payPriceSite.settlementMode === PAY_TYPE.SPOT && !payPriceSite.unitPrice)) &&
            !sheetCheckedAccount.eleNo
        }"
      >
        <view class="type-title">充值数量(单)</view>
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
              @focus="inputFocus"
              @blur="changeNum"
              @input="clearNotNum"
            />
            <view v-if="numText" class="cancel-wrap" @tap="clearWaybill">
              <image
                class="close-img"
                src="https://fscdn.zto.com/fs41/M08/A6/2F/CgRRbWU3jNyAQB8WAAADnSvfjI0877.png"
                mode="aspectFit"
              />
            </view>
          </view>
        </view>
        <view v-if="showNumTipsOne" class="num-tips"
          >网点面单余额不足，只支持使用{{ platfrom === 'alipay' ? '支付宝支付' : '微信支付' }}</view
        >
        <view v-if="showNumTipsError" class="num-tips num-tips-error">网点面单余额不足，无法充值</view>
      </view>
    </view>
    <view class="sheet-paytype">
      <view class="paytype-title">支付方式</view>
      <view
        v-for="(item, index) in payPriceSite.payTypeList"
        :key="index"
        class="paytype-box"
        :class="
          item.status !== 'enable' ||
          (item.status === 'enable' && (getSiteAmountNotEnoughPayTypeStatus(item) || getPayTypeStatus(item)))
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
              (item.status === 'enable' && (getSiteAmountNotEnoughPayTypeStatus(item) || !!item.balanceIsNotEnough))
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
                  isSiteAmountNotEnough &&
                  ((isStraightChainOrNotOpenWalletOrNotCondition && payPriceSite.settlementMode === PAY_TYPE.SPOT) ||
                    payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY)
              }"
            >
              {{ subitem }}
            </span>

            <span
              v-if="
                item.status === 'enable' &&
                  (item.payType === PAY_TYPE_CHANNEL.PRWALLET || item.payType === PAY_TYPE_CHANNEL.WALLET) &&
                  isSiteAmountNotEnough &&
                  [1, 3, 5].includes(showWhichRechangeMode.mode)
              "
              class="tag-item"
              >不支持</span
            >
            <span
              v-else-if="
                item.status === 'enable' &&
                  isSiteAmountNotEnough &&
                  [1, 3].includes(showWhichRechangeMode.mode) &&
                  item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
                  !isSiteWalletOpen &&
                  payPriceSite.settlementMode === PAY_TYPE.SPOT
              "
              class="tag-item"
              >网点未开通钱包</span
            >
            <span
              v-else-if="
                item.status === 'enable' &&
                  isSiteAmountNotEnough &&
                  ((([2, 4, 6].includes(showWhichRechangeMode.mode) ||
                    ([1, 3].includes(showWhichRechangeMode.mode) &&
                      !isSiteWalletOpen &&
                      item.payType === PAY_TYPE_CHANNEL.ALIPAY)) &&
                    payPriceSite.settlementMode === PAY_TYPE.SPOT) ||
                    payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY)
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
              (payTyper !== item.payType && (getSiteAmountNotEnoughPayTypeStatus(item) || getPayTypeStatus(item)))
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
      <view
        v-if="platfrom === 'weixin' && payPriceSite.settlementMode !== PAY_TYPE.OFFLINEMONTHLY"
        class="paytype-box paytype-box-gray"
        @tap="onClickApliy"
      >
        <view class="paytype-icon alipay-gray"></view>
        <view class="paytype-name">
          <view class="paytype-name-top">
            <span class="pay-name-left _span">支付宝</span>
            <span class="tag-item _span hot">0手续费</span>
            <span class="tag-item _span">仅支持在支付宝中使用</span>
          </view>
        </view>
        <view class="paytype-icon noselect"></view>
      </view>
    </view>
    <!-- <view class="pay-history" @tap="toBuySheetHistory">充值记录</view> -->
    <view class="space-empty"></view>
    <view v-if="!isInputFocus" class="pay-agreement" @tap="choiceAgreement">
      <view class="agreement-icon" :class="{ checked: agreementChecked }"></view>
      <view class="agreement-text">
        我已阅读并同意《<text class="agreement-title" @tap.stop="agreementOpen">充值购买协议</text>》
      </view>
    </view>
    <view v-if="!isInputFocus" class="sheet-footer">
      <view class="sheet-left">
        <!-- @tap="checkPrice" -->
        <view class="sheet-amount">
          应付金额：
          <view v-if="!isSettlementMode" class="amount-text"
            >¥{{ sheetAmount && sheetAmount.totalFee ? sheetAmount.totalFee : '-' }}</view
          >
          <view v-else class="amount-text"
            >¥{{
              sheetAmount && (sheetAmount.totalFee || sheetAmount.totalFee === 0) ? sheetAmount.totalFee : '-'
            }}
            (线下结算)</view
          >
          <!-- <view v-if="!isSettlementMode" class="amount-icon" :class="{ open: pricePopupSwitch }"></view> -->
        </view>
        <view v-if="sheetAmount && sheetAmount.serviceFee" class="sheet-service">
          含{{ sheetAmount.serviceFee }}元手续费
        </view>
      </view>
      <view class="sheet-submit" :class="!payTyper ? 'sheet-submit-disabled' : ''" @tap="onPay">提交</view>
    </view>
    <!-- 登录提示 -->
    <login-hint :loginStauts="loginStauts"></login-hint>
    <!-- 购买协议 -->
    <agreement ref="agreement" @agreeAgreement="agreeAgreement"></agreement>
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
import price from '@/components/buysheet/price/price'
import loginHint from '@/components/buysheet/loginHint'
import agreement from '@/components/buysheet/agreement'
import sheetListByMobile from '@/components/buysheet/sheetListByMobile'
import mobileVerification from '@/components/buysheet/mobileVerification'
import settlementModeConfirm from '@/components/buysheet/settlementModeConfirm/settlementModeConfirm'
import priceHint from '@/utils/mixins/priceHint.js'
import { showTip, isMobile, debounce } from '@/utils/util'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'
import { wxLogin } from '@/utils/service'
import { dto } from '@/utils/userDto.js'
import { getPropertiesFromApollo } from '@/api/userInfo'
import {
  toAppPay,
  getPayFee,
  phoneAuth,
  querySheetByMobile,
  getAlipayWalletValidateContractSubjectApi,
  createRechargeAppOrder,
  electronicRechargeOrderDetailApi,
  getDefaultElectronicAccountRechargeScene,
  walletRegisterQueryApi,
  queryBalanceApi
} from '@/api/buySheet/buySheet'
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
  mixins: [priceHint, yearActivitySwitch],
  data() {
    return {
      pageName: 'createOrder',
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
      numList: [500, 1000, 2000, 5000, 10000], // 充值单位
      numChecked: null, // 选中的充值单位
      numText: '', // 输入的充值单位
      numListChecked: null, //
      sheetAmount: null, // 应付金额
      firstClickMobile: true, // 是否首次点击手机号tab
      sheetListByMobile: [], // 面单列表 - 手机号查单
      pageTotal: 0, // 总页数
      pageIndex: 1, // 当前页码
      pageSize: 50, // 每页数据量
      notMore: false, // 没有更多数据
      paySwitch: true, // 支付防抖开关
      shopNotClick: false, // 店铺选项不可点击状态
      payTyper: this.getDefaultPayType(),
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
      rechargeScene: '', // 二维码或短链进来充值
      deviceId: '', // 设备id
      loginMobile: '', // 登录的手机号
      isInputFocus: false,
      PAY_TYPE_CHANNEL,
      PAY_TYPE_CHANNEL_OBJ,
      isHasAlertIng: false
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
    },
    isSiteWalletOpen() {
      const { payPriceSite } = this
      const payTypeList = payPriceSite.payTypeList || []
      return !!payTypeList.find(
        el => el.payType === PAY_TYPE_CHANNEL.ALIPAY && el?.extend?.aliPayHeadquartersWalletOpen
      )
    },
    isHasAliPayPayType() {
      const { payPriceSite } = this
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
    isSiteAmountNotEnough() {
      const { payPriceSite, numChecked } = this
      if (!numChecked || Number.isNaN(numChecked)) {
        return false
      }
      if (!payPriceSite.siteAmount || Number.isNaN(payPriceSite.siteAmount)) {
        return true
      }
      return Number(numChecked) > Number(payPriceSite.siteAmount)
    },
    isOverdraftSiteAmount() {
      const { payPriceSite } = this
      return !!payPriceSite.overdraftSiteAmount || false
    },
    showNumTipsOne() {
      const { numChecked, isSiteAmountNotEnough, payPriceSite, isOverdraftSiteAmount, showWhichRechangeMode } = this
      return !!(
        numChecked &&
        isSiteAmountNotEnough &&
        payPriceSite.settlementMode === PAY_TYPE.SPOT &&
        [1, 3, 5].includes(showWhichRechangeMode.mode)
      )
    },
    showNumTipsError() {
      const { numChecked, payPriceSite, isSiteAmountNotEnough, isOverdraftSiteAmount, showWhichRechangeMode } = this
      return !!(
        numChecked &&
        isSiteAmountNotEnough &&
        (([2, 4, 6].includes(showWhichRechangeMode.mode) && payPriceSite.settlementMode === PAY_TYPE.SPOT) ||
          payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY)
      )
    },
    // showNumTipsOne() {
    //   const { numChecked, isSiteAmountNotEnough, payPriceSite, isStraightChainOpenWalletCondition } = this
    //   return !!(
    //     numChecked &&
    //     isSiteAmountNotEnough &&
    //     payPriceSite.settlementMode === PAY_TYPE.SPOT &&
    //     isStraightChainOpenWalletCondition
    //   )
    // },
    // showNumTipsError() {
    //   const { numChecked, payPriceSite, isSiteAmountNotEnough, isStraightChainOrNotOpenWalletOrNotCondition } = this
    //   return !!(
    //     numChecked &&
    //     isSiteAmountNotEnough &&
    //     ((isStraightChainOrNotOpenWalletOrNotCondition && payPriceSite.settlementMode === PAY_TYPE.SPOT) ||
    //       payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY)
    //   )
    // },
    showWhichRechangeMode() {
      const { payPriceSite } = this
      if (payPriceSite.siteRechargeMode === 2) {
        if (payPriceSite.supportHeadquartersRecharge) {
          return { mode: 1 }
        }
        return { mode: 2 }
      }
      if (payPriceSite.siteRechargeMode === 1) {
        if (payPriceSite.supportHeadquartersRecharge) {
          return { mode: 3 }
        }
        return { mode: 4 }
      }
      if (payPriceSite.siteRechargeMode === -1 && payPriceSite.overdraftSiteAmount) {
        return { mode: 5 }
      }
      return { mode: 6 }
    },
    isWeiXin() {
      return this.platfrom === 'weixin'
    },
    isAlipay() {
      return this.platfrom === 'alipay'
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
      if (this.isFirstLoad) {
        await this.getActivityBase()
        if (this.platfrom === 'alipay') {
          this.isActivityWitch = false
        }
      }

      if (this.from === 'center' && this.isFirstLoad) {
        this.getDefaultHistory()
      } else {
        const payPrice = this.getPayPrice()
        if (payPrice.sheetAmount === '--' || (!payPrice.sheetAmount && payPrice.sheetAmount !== 0)) {
          const result = await this.getQueryBalance(payPrice)
          payPrice.sheetAmount = result.sheetAmount || result.sheetAmount === 0 ? result.sheetAmount : '--'
        }
        payPrice.isLoadingSingleSheetAmount = false
        this.SET_PAY_PRICE_SITE(JSON.parse(JSON.stringify(payPrice)))

        if (this.isFirstLoad) {
          this.payTyper = this.getDefaultPayType(payPrice)
          if (payPrice.quantity) {
            this.numText = payPrice.quantity
            this.changeNum()
          }
          if (payPrice.contractSubject) {
            this.contractSubject = payPrice.contractSubject
          }
        }
      }
      this.walletRegisterQuery()
      this.getNumList()
      if (this.orderNo) {
        this.queryDetail()
      }
      this.paySwitch = true

      this.isFirstLoad = false
      this.queryDevice()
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
    getDefaultPayType(payPrice) {
      if (payPrice && payPrice.payTypeList && payPrice.payTypeList.length > 0) {
        const item = payPrice.payTypeList.filter(
          el => el.status === 'enable' && !this.getSiteAmountNotEnoughPayTypeStatus(el)
        )
        if (item && item.length > 0) {
          return item[0].payType
        }
      }
      return ''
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
        const priceObj = JSON.parse(JSON.stringify(result))
        // 储存选中网点
        this.SET_SITE_CHECKED_ACCOUNT(objSite)
        // 储存选中面单
        this.SET_SHEET_CHECKED_ACCOUNT(objEleNo)
        this.SET_PAY_PRICE_SITE(priceObj)
      }
    },
    onClickApliy() {
      this.showMsgAlert('受平台限制，无法使用。如需使用请下载“中通快递”APP或至支付宝搜“中通快递管家”小程序进行充值')
    },
    onChangePayType(item) {
      let flag = true
      let tips = ''
      if (item.status !== 'enable') {
        if (item.status === 'siteNoAccount' || item.status === 'salesmanNoAccount') {
          const sheetItem = JSON.parse(JSON.stringify(this.sheetCheckedAccount))
          sheetItem.tip = item.tip
          sheetItem.status = item.status
          this.openPayTypeDialog(sheetItem)
          return
        }
        tips = item.tip
        flag = false
        if (!flag) {
          this.showMsgAlert(tips)
          return
        }
      } else if (item.status === 'enable' && item.payType === PAY_TYPE_CHANNEL.WALLET && !!item.balanceIsNotEnough) {
        console.log('----onChangePayType1:')
        tips = '管家钱包余额不足'
        flag = false
      } else if (item.status === 'enable' && item.payType === PAY_TYPE_CHANNEL.PRWALLET && !!item.balanceIsNotEnough) {
        tips = '当前预付款钱包余额不足，请充值后使用'
        flag = false
      }

      let flagTwo = true
      let tipsTwo = ''
      if (
        item.status === 'enable' &&
        item.payType === PAY_TYPE_CHANNEL.PRWALLET &&
        this.isSiteAmountNotEnough &&
        this.payPriceSite.settlementMode === PAY_TYPE.SPOT &&
        [1, 3, 5].includes(this.showWhichRechangeMode.mode)
      ) {
        tipsTwo = '网点面单余额不足时，不支持用预付款钱包支付'
        flagTwo = false
      } else if (
        item.status === 'enable' &&
        item.payType === PAY_TYPE_CHANNEL.WALLET &&
        this.isSiteAmountNotEnough &&
        this.payPriceSite.settlementMode === PAY_TYPE.SPOT &&
        [1, 3, 5].includes(this.showWhichRechangeMode.mode)
      ) {
        tipsTwo = '网点面单余额不足时，不支持用管家钱包支付'
        flagTwo = false
      }

      if (
        item.status === 'enable' &&
        this.isSiteAmountNotEnough &&
        [1, 3].includes(this.showWhichRechangeMode.mode) &&
        item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
        !this.isSiteWalletOpen &&
        this.payPriceSite.settlementMode === PAY_TYPE.SPOT
      ) {
        // 网点的面单对应的收款账号未开通钱包
        const sheetItem = JSON.parse(JSON.stringify(this.sheetCheckedAccount))
        sheetItem.statusCode = 10004
        this.openDialog(10004, sheetItem, true)
        return
      }
      if (
        item.status === 'enable' &&
        this.isSiteAmountNotEnough &&
        (([2, 4, 6].includes(this.showWhichRechangeMode.mode) && this.payPriceSite.settlementMode === PAY_TYPE.SPOT) ||
          this.payPriceSite.settlementMode === PAY_TYPE.OFFLINEMONTHLY)
      ) {
        const sheetItem = JSON.parse(JSON.stringify(this.sheetCheckedAccount))
        sheetItem.statusCode = 10003
        this.openDialog(10003, sheetItem, true)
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
      if (this.numChecked) {
        this.getAmount()
      }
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
    inputFocus() {
      // #ifdef  MP-ALIPAY
      this.isInputFocus = true
      // #endif
    },
    clearNotNum(e) {
      const numText = e.detail.value
      this.$nextTick(() => {
        this.numChecked = null
        this.numListChecked = null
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
      const payPrice = this.getPayPrice()
      this.contractSubject = payPrice.contractSubject || ''
    },
    // 清空数量和应付金额
    clearNumAndPrice() {
      this.sheetAmount = null
      this.numChecked = null
      this.numListChecked = null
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
      let errorTips = ''
      let isError = false
      let sheetAmount = payPrice.sheetAmount
      if (payPrice.sheetAmount === '--' || (!payPrice.sheetAmount && payPrice.sheetAmount !== 0)) {
        sheetAmount = 0
      }
      if (parseInt(item) < payPrice.minBuyCount) {
        errorTips = `购买数量不能低于${payPrice.minBuyCount}个，如需调整请联系网点处理`
        isError = true
      } else if (parseInt(item) > payPrice.maxBuyCount) {
        errorTips = `今日购买额度剩余${payPrice.maxBuyCount}单，如需提高购买额度请联系网点处理`
        isError = true
      } else if (
        parseInt(payPrice.maxAvailableStock) &&
        parseInt(item) + parseInt(sheetAmount) > payPrice.maxAvailableStock
      ) {
        errorTips = `网点设置的最大可用库存余额上限是${payPrice.maxAvailableStock}，请调整充值数量`
        isError = true
      }
      if (isError) {
        this.showMsgAlert(errorTips)
        return
      }
      this.numText = ''
      this.$nextTick(() => {
        this.numListChecked = item
        this.numChecked = item
        this.validateSiteAmountIsNotEnough()

        this.getAmount()
      })
    },
    validateSiteAmountIsNotEnough() {
      if (this.payPriceSite && this.payPriceSite.payTypeList) {
        this.validatePayType(this.payPriceSite.payTypeList)
      }
      // if (
      //   this.isSiteAmountNotEnough &&
      //   this.payPriceSite.settlementMode === PAY_TYPE.SPOT &&
      //   this.isOverdraftSiteAmount
      // ) {
      //   // this.showMsgAlert(`网点面单余额不足，继续充值只能使用${this.platfrom === 'alipay' ? '支付宝支付' : '微信支付'}`)
      // } else if (this.isSiteAmountNotEnough) {
      //   // const sheetItem = JSON.parse(JSON.stringify(this.sheetCheckedAccount))
      //   // sheetItem.statusCode = 10003
      //   // this.openDialog(10003, sheetItem, true)
      // }
    },
    // 输入充值单位
    changeNum() {
      // #ifdef  MP-ALIPAY
      this.isInputFocus = false
      // #endif
      if (this.numText) {
        // 当前TAB的报价数据
        const payPrice = this.getPayPrice()
        let errorTips = ''
        let isError = false
        let sheetAmount = payPrice.sheetAmount
        if (payPrice.sheetAmount === '--' || (!payPrice.sheetAmount && payPrice.sheetAmount !== 0)) {
          sheetAmount = 0
        }

        if (parseInt(this.numText) < payPrice.minBuyCount) {
          errorTips = `购买数量不能低于${payPrice.minBuyCount}个，如需调整请联系网点处理`
          isError = true
        } else if (parseInt(this.numText) > payPrice.maxBuyCount) {
          errorTips = `今日购买额度剩余${payPrice.maxBuyCount}单，如需提高购买额度请联系网点处理`
          isError = true
        } else if (
          parseInt(payPrice.maxAvailableStock) &&
          parseInt(this.numText) + parseInt(sheetAmount) > payPrice.maxAvailableStock
        ) {
          errorTips = `网点设置的最大可用库存余额上限是${payPrice.maxAvailableStock}，请调整充值数量`
          isError = true
        }
        if (isError) {
          this.showMsgAlert(errorTips)
          this.clearNumAndPrice()
          return
        }
        this.numListChecked = null
        this.numChecked = parseInt(this.numText)
        this.validateSiteAmountIsNotEnough()
      } else {
        this.numChecked = null
        this.numListChecked = null
        // 清空应付金额
        this.sheetAmount = null
      }
      this.getAmount()
    },
    // 获取应付金额
    async getAmount() {
      if (this.numChecked) {
        let payTyper = this.payTyper
        if (!this.payTyper) {
          // 没有选中的数量
          const payPrice = this.getPayPrice()
          if (payPrice && payPrice.payTypeList && payPrice.payTypeList.length > 0) {
            const item = payPrice.payTypeList.filter(el => el.status === 'enable')
            if (item && item.length > 0) {
              payTyper = item[0].payType
            } else {
              payTyper = ''
            }
          }
        }
        if (!payTyper) {
          this.sheetAmount = null
          return
        }
        const sheetChecked = this.getSheetChecked()
        const params = {
          payType: payTyper,
          electronicAccount: sheetChecked.eleNo,
          siteCode: sheetChecked.siteCode,
          quantity: this.numChecked
        }
        const res = await getPayFee(params)
        if (res.status && res.result) {
          const payPrice = this.getPayPrice()
          this.sheetAmount = res.result
          this.sheetAmount.price = payPrice.unitPrice || payPrice.unitPrice === 0 ? payPrice.unitPrice.toString() : null
          this.sheetAmount.qunantity = this.numChecked
          this.contractSubject = payPrice.contractSubject
          if (payPrice && payPrice.payTypeList) {
            this.validatePayType(payPrice.payTypeList)
          }
        } else {
          this.sheetAmount = null
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      } else {
        this.sheetAmount = null
        // 没有选中的数量
        const payPrice = this.getPayPrice()
        if (payPrice && payPrice.payTypeList) {
          this.validatePayType(payPrice.payTypeList)
        }
        this.payTyper = this.getDefaultPayType(payPrice)
      }
    },
    async validatePayType(payTypeList) {
      let isBalanceSmallPayType = false
      let isSiteAmountsNotEnough = false
      let tempPayTypeData = JSON.parse(JSON.stringify(payTypeList))
      const payPriceSite = JSON.parse(JSON.stringify(this.payPriceSite))
      tempPayTypeData = tempPayTypeData.map(ele => {
        if (ele.payType === PAY_TYPE_CHANNEL.PRWALLET || ele.payType === PAY_TYPE_CHANNEL.WALLET) {
          if (ele && ele.status === 'enable') {
            const balance = ele.balance || 0
            if (this.sheetAmount && Number(balance) < Number(this.sheetAmount.totalFee)) {
              ele.balanceIsNotEnough = true
              if (this.payTyper === ele.payType) {
                isBalanceSmallPayType = true
              }
            } else {
              ele.balanceIsNotEnough = false
            }
          }
        }

        if (ele && ele.status === 'enable') {
          if (this.getSiteAmountNotEnoughPayTypeStatus(ele)) {
            ele.siteAmountsNotEnough = true
            if (this.payTyper === ele.payType) {
              isSiteAmountsNotEnough = true
            }
          } else {
            ele.siteAmountsNotEnough = false
          }
        } else {
          ele.siteAmountsNotEnough = false
        }

        return { ...ele }
      })
      // console.log('----tempPayTypeData:', tempPayTypeData)
      // console.log('----isSiteAmountsNotEnough:', isSiteAmountsNotEnough)
      // console.log('----isBalanceSmallPayType:', isBalanceSmallPayType)
      payPriceSite.payTypeList = tempPayTypeData
      this.SET_PAY_PRICE_SITE(payPriceSite)
      // 钱包、预支付钱包不满足
      if (isBalanceSmallPayType || isSiteAmountsNotEnough) {
        // 是否有可支付的方式
        let isHas = false
        for (let index = 0; index < tempPayTypeData.length; index++) {
          const element = tempPayTypeData[index]
          // 网点余额不足
          if (
            (element.status === 'enable' &&
              ![PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
              !this.getSiteAmountNotEnoughPayTypeStatus(element)) ||
            (element.status === 'enable' &&
              [PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
              element.balanceIsNotEnough === false &&
              !this.getSiteAmountNotEnoughPayTypeStatus(element))
          ) {
            isHas = true
            this.payTyper = element.payType
            // eslint-disable-next-line
            await this.getAmount()
            break
          }
        }
        if (!isHas) {
          this.payTyper = ''
        }
      }
      if (!this.payTyper) {
        // 是否有可支付的方式
        let isHas = false
        if (tempPayTypeData && tempPayTypeData.length > 0) {
          for (let index = 0; index < tempPayTypeData.length; index++) {
            const element = tempPayTypeData[index]
            // 网点余额不足
            if (
              (element.status === 'enable' &&
                ![PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
                !this.getSiteAmountNotEnoughPayTypeStatus(element)) ||
              (element.status === 'enable' &&
                [PAY_TYPE_CHANNEL.PRWALLET, PAY_TYPE_CHANNEL.WALLET].includes(element.payType) &&
                element.balanceIsNotEnough === false &&
                !this.getSiteAmountNotEnoughPayTypeStatus(element))
            ) {
              isHas = true
              this.payTyper = element.payType
              // eslint-disable-next-line
              await this.getAmount()
              break
            }
          }
        }
        if (!isHas) {
          this.payTyper = ''
        }
      }
      console.log('-----payPriceSite:', this.payPriceSite)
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
          const payPrice = this.getPayPrice()
          this.contractSubject = payPrice.contractSubject || ''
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
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      console.log('-----lastPage:', lastPage)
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
    // 登录判断
    async needLogin() {
      const loginRes = await this.$handleUserLogin(false)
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
    }, 400),
    judgingConditions() {
      const sheetChecked = this.getSheetChecked()
      const payPrice = this.getPayPrice()
      this.contractSubject = payPrice.contractSubject
      if (this.sheetType === 'account' && !sheetChecked.siteCode) {
        uni.showToast({
          title: '请选择合作网点',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!sheetChecked || !sheetChecked.eleNo) {
        uni.showToast({
          title: '请选择要充值的面单账号',
          icon: 'none',
          mask: true
        })
        return false
      }

      if (!sheetChecked || !sheetChecked.shopName) {
        uni.showToast({
          title: '请选择要充值的店铺',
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
      if (this.payTyper <= 0 || this.payTyper === '') {
        uni.showToast({
          title: '请选择支付方式后再提交',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (!this.sheetAmount || !this.sheetAmount.qunantity) {
        uni.showToast({
          title: '请输入充值数量',
          icon: 'none',
          mask: true
        })
        return false
      }
      let tips = ''
      let flagIsNotEnough = true
      if (
        (this.payTyper === PAY_TYPE_CHANNEL.WALLET || this.payTyper === PAY_TYPE_CHANNEL.PRWALLET) &&
        payPrice.payTypeList &&
        payPrice.payTypeList.length > 0
      ) {
        const item = payPrice.payTypeList.find(el => el.payType === this.payTyper)
        if (item && item.balanceIsNotEnough) {
          tips =
            this.payTyper === PAY_TYPE_CHANNEL.WALLET
              ? '管家钱包余额不足，请充值后使用'
              : '当前预付款钱包余额不足，请充值后使用'
          flagIsNotEnough = false
        }
      }
      if (!flagIsNotEnough) {
        showTip(tips)
        return
      }

      if (!this.agreementChecked) {
        uni.showToast({
          title: '请同意充值购买协议',
          icon: 'none',
          mask: true
        })
        return false
      }
      if (
        this.contractSubject &&
        (this.payTyper === PAY_TYPE_CHANNEL.WEIXIN ||
          this.payTyper === PAY_TYPE_CHANNEL.PRWALLET ||
          this.payTyper === PAY_TYPE_CHANNEL.SETTLEMENTMODE)
      ) {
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
        if (this.payTyper === PAY_TYPE_CHANNEL.SETTLEMENTMODE) {
          uni.hideLoading()
          this.settlementModeTwoConfirm()
          return
        }
        if (this.payTyper === PAY_TYPE_CHANNEL.WALLET || this.payTyper === PAY_TYPE_CHANNEL.PRWALLET) {
          this.onWalletPay()
          return
        }

        if (this.payTyper === PAY_TYPE_CHANNEL.WEIXIN) {
          this.onPayWechat()
        }
        if (this.payTyper === PAY_TYPE_CHANNEL.ALIPAY) {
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
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: PAY_TYPE_CHANNEL.SETTLEMENTMODE })
        if (payRes.status) {
          that.paySwitch = true
          // 支付成功后清空页面数据
          that.clearPageData()
          that.toBuySheetHistory()
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.inProgressOrder(payRes.message)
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
    // 微信 - 充值API调用
    async onPayWechat() {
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
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: PAY_TYPE_CHANNEL.WEIXIN })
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
              console.log('requestPayment-success:', res)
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
              console.log('requestPayment-err:', err)
              that.paySwitch = true
              uni.hideLoading()
              setTimeout(() => {
                showTip('支付失败，请重试', '', 2000)
              }, 1000)
              that.toBuySheetHistory()
            }
          })
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.paySwitch = true
          uni.hideLoading()
          that.inProgressOrder(payRes.message)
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
      const params = {
        channel: 'alipayMiniProgram'
      }
      if (that.sheetCheckedAccount.eleNo) {
        params.electronicAccountList = [that.sheetCheckedAccount.eleNo]
        params.siteCode = that.sheetCheckedAccount.siteCode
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
      const sheetChecked = this.getSheetChecked()
      const params = {
        siteCode: sheetChecked.siteCode, // 网点code
        electronicAccount: sheetChecked.eleNo, // 面单账号
        price: this.sheetAmount.price.toString(), // 单价
        qunantity: this.sheetAmount.qunantity, // 充值数量
        rechargeScene: this.rechargeScene
      }
      const orderRes = await createRechargeAppOrder(params)
      if (orderRes.status && orderRes.result) {
        app.globalData.zcatTrack(this.authCode, orderRes.result, '支付宝小程序')
        const payRes = await toAppPay({ orderNo: orderRes.result, payType: PAY_TYPE_CHANNEL.ALIPAY })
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
        } else if (!payRes.status && payRes.statusCode === 136) {
          that.paySwitch = true
          uni.hideLoading()
          that.inProgressOrder(payRes.message)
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
    // 判断是否余额不足
    getPayTypeStatus(item) {
      const { sheetAmount } = this
      const balance = item.balance || 0
      return (
        (item.payType === PAY_TYPE_CHANNEL.PRWALLET || item.payType === PAY_TYPE_CHANNEL.WALLET) &&
        item.status === 'enable' &&
        sheetAmount &&
        (!item.balance || Number(sheetAmount.totalFee) > Number(balance))
      )
    },
    // 判断是否余额足
    getPayTypeEnghtStatus(item) {
      const isPay = this.getPayTypeStatus(item)
      return (
        (item.payType === PAY_TYPE_CHANNEL.PRWALLET || item.payType === PAY_TYPE_CHANNEL.WALLET) &&
        item.status === 'enable' &&
        !isPay
      )
    },
    // 判断item.status === 'enable'时 是否网点余额不足，走逻辑判断支付方式是否可用
    getSiteAmountNotEnoughPayTypeStatus(item) {
      const {
        payPriceSite,
        isSiteAmountNotEnough,
        isOverdraftSiteAmount,
        showWhichRechangeMode,
        isSiteWalletOpen
      } = this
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
        payPriceSite.settlementMode === PAY_TYPE.SPOT &&
        ((item.payType === PAY_TYPE_CHANNEL.ALIPAY &&
          (([1, 3].includes(showWhichRechangeMode.mode) && isSiteWalletOpen) ||
            [5].includes(showWhichRechangeMode.mode))) ||
          (item.payType === PAY_TYPE_CHANNEL.WEIXIN && [1, 3, 5].includes(showWhichRechangeMode.mode)))
      ) {
        return false
      }

      return true
    },
    clearSite() {
      this.SET_SITE_CHECKED_ACCOUNT({})
      this.SET_PAY_PRICE_SITE({})
      this.clearNumAndPrice()
      this.updateContractSubject()
    },
    clearEleNo() {
      this.SET_SHEET_CHECKED_ACCOUNT({})
      this.SET_PAY_PRICE_SITE({})
      this.clearNumAndPrice()
      this.updateContractSubject()
    },
    // 销毁页面时，清空数据
    clearPageData() {
      this.SET_SITE_CHECKED_ACCOUNT({})
      this.SET_SHEET_CHECKED_ACCOUNT({})
      this.SET_SHEET_CHECKED_BY_MOBILE({})
      this.SET_PAY_PRICE_SITE({})
      this.SET_PAY_PRICE_MOBILE({})
      this.clearNumAndPrice()
      this.contractSubject = ''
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
          } else if (result.status === 1) {
            // 支付成功后清空页面数据
            setTimeout(() => {
              showTip('支付失败，请重试', '', 2000)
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
      this.$refs.settlementModeConfirm && this.$refs.settlementModeConfirm.open()
      this.paySwitch = true
    },
    concelSettlement() {
      this.$refs.settlementModeConfirm && this.$refs.settlementModeConfirm.close()
    },
    confirmSettlement() {
      this.$refs.settlementModeConfirm && this.$refs.settlementModeConfirm.close()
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
    },
    clearWaybill() {
      this.numText = ''
      this.changeNum()
    },
    closedBanner() {
      this.$nextTick(() => {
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
    async refreshSheetAmount(row, index) {
      const sleep = millisecond => {
        return new Promise(resolve => {
          setTimeout(() => {
            resolve()
          }, millisecond)
        })
      }
      const that = this
      that.$set(that.payPriceSite, 'isLoadingSingleSheetAmount', true)
      const payPriceSite = that.payPriceSite
      await sleep(1000)
      try {
        const result = await that.getQueryBalance(row)
        payPriceSite.sheetAmount = result.sheetAmount || result.sheetAmount === 0 ? result.sheetAmount : '--'
        payPriceSite.isLoadingSingleSheetAmount = false
        this.SET_PAY_PRICE_SITE(payPriceSite)
      } catch (error) {
        payPriceSite.sheetAmount = '--'
        payPriceSite.isLoadingSingleSheetAmount = false
        this.SET_PAY_PRICE_SITE(payPriceSite)
      }
    },
    getQueryBalance(row) {
      const postData = {
        electronicAccount: this.sheetCheckedAccount?.eleNo,
        siteCode: this.sheetCheckedAccount?.siteCode,
        expressNo: 'ZTO'
      }
      return new Promise((resolve, reject) => {
        queryBalanceApi(postData)
          .then(res => {
            if (res.status) {
              resolve(res.result)
              return
            }
            resolve({})
          })
          .catch(err => {
            resolve({})
          })
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import 'createOrder';
</style>
