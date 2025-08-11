<template>
  <view @tap="closeNewSender">
    <view class="back-image">
      <image class="header-image" src="https://fscdn.zto.com/fs41/M08/0E/06/CgRRbWZrrA6AaVDLAABQJhdARCA747.png"></image>
    </view>
    <view class="wrapper">
      <!-- 寄 -->
      <i-address-card class="send" :address="send" @info="toEditSendInfo" @book="toSendAddressBook" />
      <!-- 寄推荐 -->
      <view v-if="newSenderVisible" class="recommand-sender">
        <view class="recommand-sender-wrap" @tap="chooseNewSender">
          <view class="recommand-tips">检测到有新增/编辑的地址，点击使用</view>
          <view class="recommand-sender-info">{{ newSend.name }} {{ newSend.phone }}</view>
          <view class="recommand-sender-address"
            >{{ newSend.province }}{{ newSend.city }}{{ newSend.district }}{{ newSend.address }}</view
          >
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/close-text.png"
            class="recommand-close-image"
            @tap.stop.prevent="closeNewSender"
          ></image>
        </view>
      </view>
      <view class="order-type-col">
        <view class="operation-model">
          <text class="label">合作模式</text>
          <view class="btn-list">
            <view class="btn-list-col" :class="downOrderType === 1 ? 'active' : ''" @tap="choiceOrderType(1)"
              >中通优惠寄</view
            >
            <view class="btn-list-col" :class="downOrderType === 2 ? 'active' : ''" @tap="choiceOrderType(2)"
              >网点线下</view
            >
          </view>
        </view>

        <view class="tips" :class="downOrderType === 2 ? 'no-border' : ''"
          >“中通优惠寄”模式，需先充值；“网点线下”模式，可直接下单</view
        >
        <view v-if="downOrderType === 1" class="wallet-wrap">
          <view class="wallet-money"
            >优惠寄运费余额: <text :class="freightMoney > 10 ? '' : 'warning-text'">￥{{ freightMoney }}</text></view
          >
          <view class="go-recharge-btn" @tap.prevent.stop="goRecharge">去充值</view>
        </view>
      </view>
      <!-- 已添加收件人数显示（大于1个才显示） -->
      <view v-if="isReceiveOne" class="receive-bar">
        <text class="receive-logo">收</text>
        <text class="count-tip">
          已添加
          <text style="color: #ff8a00">{{ receive.length }}</text>
          个收件人
        </text>
        <view class="vertical-line-short"></view>
        <view class="address-book" @tap="toReceiveAddressBook">
          <text>地址簿</text>
        </view>
      </view>
      <!-- 收 -->
      <block v-for="(item, index) in receive" :key="index">
        <i-address-card
          ref="receiveRef"
          :key="index"
          class="receive"
          :logoText="!isReceiveOne ? '收' : index + 1"
          :address="item"
          :dataIndex="index"
          :downOrderType="downOrderType"
          @info="toEditReceiveInfo"
          @book="toReceiveAddressBook"
          @delete="deleteReceive"
          @remark="editRemark"
          @confirm="chooseGoodsInfo"
          @showGoods="goObjectInfo"
        ></i-address-card>
      </block>

      <view v-if="downOrderType === 1" class="range-type-wrap">
        <text class="label">上门时间</text>
        <view class="range-type-list">
          <view
            class="range-type-col"
            :class="schedulePickUpTimeRangeType === 1 ? 'active' : ''"
            @tap="selectRangeType(1)"
          >
            <view class="range-type-col-title">当日取</view>
            <view class="range-type-col-sub">下单后业务员联系您预约取件时间</view>
            <image
              class="select-top-right-arrow"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/select-top-right-arrow.png"
            />
          </view>
          <view
            class="range-type-col"
            :class="schedulePickUpTimeRangeType > 1 ? 'active' : ''"
            @tap="selectRangeType(2)"
          >
            <view class="range-type-col-title">定时取</view>
            <view class="range-type-col-sub">
              <view>{{ labelText || '请选择上门时间 (最快2小时内)' }}</view>
              <image
                v-if="schedulePickUpTimeRangeType >= 2"
                class="right-arrow-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-right-arrow.png"
              />
              <image
                v-else
                class="right-arrow-icon"
                src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/black-right-arrow.png"
              />
            </view>
            <image
              class="select-top-right-arrow"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/select-top-right-arrow.png"
            />
          </view>
        </view>
      </view>
      <view class="add-receive-list">
        <view class="add-receive-single" @tap="toAddReceiveInfo">
          <image
            class="add-receive-single-image"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/add-receiver.png"
          ></image>
          <text class="add-receive-single-text">添加收件人</text>
        </view>
        <view class="add-receive-single" @tap="handleCopyShow">
          <image
            class="add-receive-single-image"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/copy.png"
          ></image>
          <text class="add-receive-single-text">智能识别</text>
        </view>
        <view class="add-receive-mul" @tap="toAddressAnalysis">
          <image
            class="add-receive-mul-image"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/batch-shibie.png"
          ></image>
          <text class="add-receive-mul-text">批量识别</text>
        </view>
      </view>
      <view class="space-empty"></view>
      <!-- 底部固定提交栏 -->
      <view class="submit-bar">
        <view>
          <view v-if="downOrderType !== 1" class="submit-bar-config" @tap="handlePrintConfig">
            <text>更多操作</text>
            <image
              class="image"
              src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/a1dc7fff75ec4b039035f35fa73d79d8.png"
            ></image>
          </view>
        </view>

        <view class="submit-bar-btn">
          <view v-if="canSubmit" class="hobby-btn" :class="downOrderType === 1 ? 'youhuiji' : ''" @tap="submitOrder">{{
            hobbyText
          }}</view>
          <view v-else class="disable hobby-btn" :class="downOrderType === 1 ? 'youhuiji' : ''">{{ hobbyText }}</view>
          <view
            v-if="canSubmit"
            class="submit-btn"
            :class="downOrderType === 1 ? 'youhuiji' : ''"
            @tap="saveOrder('save')"
            >下单</view
          >
          <view v-else class="disable submit-btn" :class="downOrderType === 1 ? 'youhuiji' : ''">下单</view>
        </view>
      </view>
      <!-- 底部固定提交栏 -->

      <!-- 打印设置弹窗 -->
      <van-popup
        :show="printConfig"
        custom-class="popup"
        position="bottom"
        @touchmove.native.stop.prevent="touchmove"
        @close="closePrintConfig"
        @click-overlay="closePrintConfig"
      >
        <view class="print-setting">
          <view class="PrinterTotol">
            <text v-if="hobbyText !== '下单并打印'" @tap="handleNowPrint">下单并打印</text>
            <view v-if="hobbyText !== '提交给快递员打印'" class="Printer-total-text" @tap="handleCourierShow"
              ><view>提交给快递员打印</view> <view class="courier-tips">此功能仅适用于“协议快递员”面单</view></view
            >
            <text
              v-if="hobbyText !== '提交给供货商' && !isShopeVersionUser"
              data-str="supplier"
              @tap="handleSupplierShow"
              >提交给供货商</text
            >
          </view>
          <view class="PrinterTotol close-btn">
            <text class="cancel" @tap.stop.prevent="handlePrintConfig">取消</text>
          </view>
        </view>
      </van-popup>

      <!-- 地址解析说明弹框 -->
      <van-popup
        :show="explainVisible"
        custom-class="explain-popup-root"
        @close="closeExplain"
        @touchmove.native.stop.prevent="catchtouchmove"
      >
        <view class="explain-popup">
          <text class="title">地址识别说明和示例</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeExplain" />
          <view class="explain-info">
            <text class="label">1</text>
            <text class="text">复制地址信息到系统粘贴板中</text>
          </view>
          <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png" class="address-explain" />
          <view class="explain-info" style="margin-bottom: 55rpx">
            <text class="label">2</text>
            <text class="text"
              >打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text
            >
          </view>
          <view class="explain-info">
            <text class="label">3</text>
            <text class="text">输入多个地址需要使用分号“；”隔开。</text>
          </view>
        </view>
      </van-popup>
      <!-- 地址解析说明弹框 -->

      <!-- 粘贴板地址解析弹窗 -->
      <van-popup
        :show="copyDialogVisible"
        custom-class="explain-popup-root"
        @close="handleCopyDialog"
        @touchmove.native.stop.prevent="catchtouchmove"
      >
        <view class="copy-dialog-popup">
          <view class="title">粘贴板的地址是否作为收件地址</view>
          <view class="copy-dialog-body" @tap="editCopyAddress">
            <view>
              <text>姓 名：</text>
              <text :class="copyData.handle.name ? '' : 'errorcolor'">{{ copyData.handle.name || '请输入姓名' }}</text>
            </view>
            <view>
              <text>电 话：</text>
              <text :class="errorCopyPhone ? 'errorcolor' : ''">{{ copyData.handle.phone || '请输入手机号' }}</text>
            </view>
            <view>
              <text>省市区：</text>
              <text :class="errorCopyAddress ? 'errorcolor' : ''">
                {{
                  copyData.handle.province
                    ? copyData.handle.province + '-' + copyData.handle.city + '-' + copyData.handle.district
                    : '请选择省市区'
                }}
              </text>
            </view>
            <view class="wordWarp">
              <text>详细地址：</text>
              <text
                :class="
                  !(copyData && copyData.handle && copyData.handle.address) ||
                  (copyData.handle.address &&
                    (copyData.handle.address.length < 4 || copyData.handle.address.length > 50))
                    ? 'errorcolor'
                    : ''
                "
                >{{
                  !(copyData && copyData.handle && copyData.handle.address)
                    ? '请输入详细地址'
                    : copyData.handle.address.length > 50 || 4 > copyData.handle.address.length
                    ? '详细地址必须在4-50个汉字之间'
                    : copyData.handle.address
                }}</text
              >
            </view>
          </view>
          <view class="copy-dialog-foot">
            <view class="no-use" @tap="closeCopyDialog">暂不使用</view>
            <view class="use" @tap="handCopyData">{{ useText }}</view>
          </view>
        </view>
      </van-popup>
      <!-- 粘贴板地址解析弹窗 -->
    </view>

    <!-- 提交给供货商 -->
    <van-popup
      :show="supplierVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeSupplierPopup"
      @click-overlay="closeSupplierPopup"
    >
      <view class="printConfig">
        <view class="title">
          <text>供货商设置</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeSupplierPopup" />
        </view>
        <view class="configlist" @tap="selectSupplier">
          <text>供货商</text>
          <view class="printValue">
            <text :class="supplierItem.userName || supplierItem.wxNickname ? 'courierColor' : ''">
              {{
                !supplierItem
                  ? '请选择供货商'
                  : (supplierItem.userName || supplierItem.wxNickname) + ' ' + supplierItem.companyName
              }}
            </text>
            <i-icon type="enter" :size="40" color="#999" style="display: flex" />
          </view>
        </view>
        <view class="submit-btn" @tap="submitOrderRequest('supplier')">确定</view>
      </view>
    </van-popup>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" lang="zh_CN" @getuserinfo="getUserInfo">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>
    <privacy-pop></privacy-pop>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      :btnList="btnList"
      :print-data="printData"
      :from="from"
      :newOrderObj="newOrderObj"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isCourier="isCourier"
      :isSafeArea="true"
      @close="closePrintPop"
      @refreshIncrement="refreshIncrement"
      @clearRecieveInfo="clearReceiveInfo"
    ></print-pop>

    <zto-handler-dialog ref="handlerDialog" title="您还没有可使用的电子面单账号， 请先绑定" :btnInfo="btnInfo">
    </zto-handler-dialog>
    <zto-time-picker
      v-if="timePickerVisible"
      :list="timeList"
      :default="defaultTime"
      @timeSelect="timeSelect"
      @close="closeTimePicker"
    ></zto-time-picker>
    <freight-balance-popup
      ref="freightPop"
      @createOrder="onCreateOrderRecharge"
      @close="onCloseFreightPup"
      @recharge="onRecharge"
    ></freight-balance-popup>
  </view>
</template>

<script>
// import iPopup from '@/components/popup/index'
import dayjs from 'dayjs'
import { mapMutations } from 'vuex'
import printPop from '@/components/print-pop/print-pop'
import yayunAlert from '@/components/yayunAlert/yayunAlert'
import iIcon from '@/components/icon/index'
import iAddressCard from '../components/addressCard/index'
import vanPopup from '@/components/popup/index'
import printerList from '../components/printerList/printerList'
import {
  getDefaultSendAddress,
  setUserHobby,
  zztOrderNumberBat,
  printOrders,
  doPrint,
  wxGetUserInfo,
  login,
  sumbitProxyOrder,
  getStaffInfoByCode,
  getEorderSetting,
  cloudPrintScan,
  getPriceApi
} from '@/utils/service'
import { addOrderMiniNew, selectOrderInfoV2, queryEleNoForPrintApi, senderAddressMatchApi } from '@/api/print/print'
import { getCustomerUserInfo } from '@/api/userInfo'
import { getShareElectronicAccountAmountApi } from '@/api/sheetListManage/index'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'
import {
  isBlank,
  isMobile,
  isMobileOrTel,
  isMobileOrTelAndVirtualTel,
  validateAddress,
  parseAddAddress,
  changeTel,
  copyValue
} from '@/utils/util'
import { BleUtil } from '@/service/blePrinter.js'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { eaccountBindGuideApi } from '@/api/optimize/optimize'
import {
  canSupportTwoHourOrderApi,
  getDiscountBillActivityApi,
  batchPreTakeBillApi,
  batchPreTakeBillResultApi
} from '@/api/billActivity/activityApi'
import { walletRegisterQueryApi } from '@/api/buySheet/buySheet'
import ZtoTimePicker from '@/components/zto-time-picker/zto-time-picker.vue'
import freightBalancePopup from '../components/freightBalancePopup'
import { accAdd } from '@/utils/math'

const app = getApp()
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247485002&idx=1&sn=2bd10ed6bdda6f28a490b09bfa374281&chksm=ebe5def6dc9257e0f626008c2df7050e6f1c98b0659b63daeb7d3e679d76d8cfecc83a8ed7d5&token=1185554619&lang=zh_CN#rd'
const utils = require('@/utils/util')

const bleUtil = new BleUtil()
const DAILY_ENUMS = {
  TODAY: 1, // 今天
  TOMORROW: 2 // 定时取
}
export default {
  components: {
    ZtoTimePicker,
    PrivacyPop,
    // iPopup,
    iIcon,
    iAddressCard,
    vanPopup,
    printerList,
    yayunAlert,
    printPop,
    freightBalancePopup
  },
  mixins: [safeStateMixin],
  data() {
    return {
      options: {},
      from: '',
      newOrderObj: null,
      newSenderVisible: false,
      timePickerVisible: false,
      inDiscountBillActivity: false,
      isShopeVersionUser: false,
      isCourier: false,
      freightBalance: 0, // 余额
      canAffordOrder: true, // 余额是否足够
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      selectIncrement: null,
      printPopVisible: false,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      efaceTipsVisible: false,
      send: {},
      newSend: {},
      // 寄件信息
      receive: [
        {
          goodsType: '生活用品',
          // 物品类型
          packageCount: 1,
          // 数量
          weight: 1,
          // 重量
          remark: '' // 备注
        }
      ],
      downOrderType: '',
      schedulePickUpTimeRangeType: '',
      pickupOptionDateType: '',
      // 收件信息容器（可以多个收件人）
      explainVisible: false,

      // 是否显示地址识别说明和示例弹窗
      canSubmit: false,

      // 底部提交按钮是否可用（收、寄件信息完整时可用）
      copyDialogVisible: false,

      // 是否显示粘贴板地址解析弹窗
      useText: '完善信息',

      // 粘贴板按钮文本提示（动态的）
      errorCopyPhone: false,

      // 拷贝的手机号是否出错
      errorCopyAddress: false,

      // 拷贝的地址号是否出错
      copyData: {
        original: '',
        handle: {
          name: false,
          phone: '',
          province: false,
          city: '',
          district: '',
          address: false
        }
      },

      // 拷贝的数据
      printConfig: false,

      // 是否显示打印设置弹框
      nowPrintShow: false,

      // 是否显示直接打印弹框
      courierShow: false,

      // 是否显示提交给快递员打印弹窗
      hobbyText: '下单并打印',

      // 底部固定栏右边按钮文本（动态改变的）
      courierItem: null,

      // 上次打印时 协议快递员信息
      faceAccount: null,

      // 上次打印时 电子面单信息（用户如果重新选择了电子面单，则该值会变化）
      printerItem: null,

      // 打印机配置
      submitResult: [],

      // 提交后返回的数据
      orderDataIsUse: false,

      // 订单数据是否已经使用（就是是否下过单了）
      authVisible: false,

      // 是否弹出微信信息授权弹窗
      supplierVisible: false,

      // 供货商弹窗状态控制
      supplierItem: null,

      // 选择的供货商信息
      settingState: {
        bindEorder: true,
        // 是否绑定电子面单
        bindStaff: true,
        // 是否绑定业务员
        bindSupplier: true // 是否绑定供货商
      },

      // 用户设置状态，用来控制点击“打印设置”操作表的功能列表
      printTemplate: null,

      // 打印模板
      // 打印机列表弹窗
      printerListVisible: false,

      state: {
        userLastPrinter: false,
        connectedPrinter: false
      },
      selectCourier: '',
      courierList: [],
      efaceList: [],
      selectEface: '',
      efaceShow: false,
      privateList: [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ],
      noClick: true,
      btnInfo: {},
      timeRangeList: [],
      timeList: [],
      days: [
        {
          value: DAILY_ENUMS.TODAY,
          label: '今天'
        },
        {
          value: DAILY_ENUMS.TOMORROW,
          label: '明天'
        }
      ],
      defaultTime: [],
      labelText: '',
      errMessage: '',
      freightMoney: 0
    }
  },
  computed: {
    isReceiveOne() {
      const receive = this.receive && Array.isArray(this.receive) ? this.receive : []
      return receive.length > 1
    },
    calTimes() {
      return this.timeRangeList
        .filter(item => ![1, 2].includes(item.rangeCode))
        .map(item => {
          const strs = item.rangeDesc.split('-')
          return {
            min: strs[0],
            max: strs[1],
            label: item.rangeDesc,
            value: item.rangeCode
          }
        })
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
    this.refreshOnLoad()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    if (!(currPage && currPage.data && currPage.data.receive)) {
    } else {
      this.receive = currPage.data.receive
      this.$nextTick(() => {
        this.$set(this, 'receive', currPage.data.receive)
        // this.receive = JSON.parse(JSON.stringify(currPage.data.receive))
      })
    }
    // if (currPage.data.send == undefined || currPage.data.send == '' || currPage.data.send.name == undefined) {
    // } else {
    //   this.send = { ...currPage.data.send }
    // }
    if (currPage.data.faceAccount == undefined || currPage.data.faceAccount == '') {
    } else {
      this.faceAccount = currPage.data.faceAccount
    }
    this.supplierItem = uni.getStorageSync('selectedSupplier') || null
    this.onShowClone3389()
  },
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    if (this.orderDataIsUse) {
      uni.removeStorage({
        key: 'orderData'
      })
      return
    }

    if (this.receive[0].name) {
      uni.setStorage({
        key: 'orderData',
        data: {
          send: this.send,
          receive: this.receive
        }
      })
    } else {
      uni.removeStorage({
        key: 'orderData'
      })
    }
  },
  methods: {
    ...mapMutations(['SET_IS_SHOP_VERSION_USER']),
    async refreshOnLoad() {
      if (!app.globalData.store.getters.mobile) {
        return
      }
      await this.getDiscountBillActivity()
      this.getCustomerUserInfoQuery()
      this.getEfaceList()
      this.queryEaccountBindGuide()
      console.log('options===>', this.options)
      if (this.options.info) {
        // 打印详情页面点击再寄一单进入该页面
        const info = JSON.parse(this.options.info) // 订单唯一标识符

        const id = info.id // 订单所在店铺的唯一标识符

        const shopId = info.shopId
        this.getOrderInfo(id, shopId)
      } else {
        // 上次用户使用的蓝牙打印机信息
        app.globalData.store.dispatch('setState', {
          userLastPrinter: uni.getStorageSync('userLastPrinter')
        }) // 获取寄件模块用户设置

        getEorderSetting({}).then(res => {
          if (res.status) {
            // 打印设置各个功能的状态动态改变之前的打印设置功能是否能继续使用
            const settingStateObj = {
              下单并打印: res.result.bindEorder,
              提交给快递员打印: res.result.bindStaff,
              提交给供货商: res.result.bindSupplier
            }
            this.setData({
              hobbyText: settingStateObj[this.hobbyText] ? this.hobbyText : '下单并打印',
              settingState: res.result
            })
          }
        }) // 获取用户上次打印偏好设置

        const orderData = uni.getStorageSync('orderData')

        if (orderData.send) {
          this.setData(
            {
              send: orderData.send,
              receive: orderData.receive
            },
            () => {
              this.setData({
                canSubmit: this.validateOrderInfo()
              })
              this.canSupportTwoHourOrder()
            }
          )
        } else {
          // 获取默认寄件人
          this.getDefaultSendAddress()
        }
        this.getSenderAddressMatch()
      }
    },
    getWalletRegisterQuery() {
      walletRegisterQueryApi({}).then(res => {
        if (res.status) {
          this.freightMoney = res.result[0]?.freightMoney || 0
        }
      })
    },
    goRecharge() {
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index'
      })
    },
    getSenderAddressMatch() {
      senderAddressMatchApi({}).then(res => {
        if (res.status) {
          if (res.result && res.result.id) {
            this.newSend = res.result
            if (this.send && this.send.id === res.result.id) {
              this.newSenderVisible = false
              return
            }
            this.newSenderVisible = true
          } else {
            this.newSenderVisible = false
          }
        } else {
          this.newSenderVisible = false
        }
      })
    },
    async onCreateOrderRecharge() {
      await this.saveOrder('save', true)
    },
    onCloseFreightPup() {},
    onRecharge() {
      this.$refs.freightPop.close()
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index?needBack=true'
      })
    },
    chooseNewSender() {
      this.send = this.newSend
      this.canSupportTwoHourOrder()
      this.newSenderVisible = false
    },
    closeNewSender() {
      this.newSenderVisible = false
      console.log('closeNewSender===>', this.newSenderVisible)
    },
    getTimeText() {
      console.log('getTimeText====>', this.timeList)
      console.log('getTimeText====>', this.defaultTime)
      if (this.defaultTime && this.defaultTime.length > 0) {
        const dayLabel = this.timeList?.find(item => item.value === this.defaultTime[0])
        const timeLabel = dayLabel?.children?.find(i => i.value === this.defaultTime[1])
        return `${dayLabel?.label || ''}${timeLabel?.label || ''}`
      }
      return ''
    },
    selectRangeType(index) {
      this.schedulePickUpTimeRangeType = index
      if (index !== 2) {
        this.pickupOptionDateType = ''
        return
      }
      if (!this.send || !this.send.phone || !this.send.name) {
        this.schedulePickUpTimeRangeType = 1
        uni.showToast({
          title: '请先输入寄件地址',
          icon: 'none',
          mask: true
        })
        return
      }
      if (index === 2 && this.timeRangeList.length <= 0) {
        this.schedulePickUpTimeRangeType = 1
        uni.showToast({
          title: '当前地址暂不支持定时取服务，请选用当日取服务',
          icon: 'none',
          mask: true
        })
        return
      }
      this.pickupOptionDateType = this.defaultTime && this.defaultTime.length > 0 ? this.defaultTime[0] : ''
      this.schedulePickUpTimeRangeType =
        this.defaultTime && this.defaultTime.length > 1 ? this.defaultTime[1].split('-')[1] : ''
      this.timePickerVisible = true
    },
    async choiceOrderType(index) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      if (this.downOrderType === index) return
      if (!this.inDiscountBillActivity && index === 1) {
        uni.navigateTo({
          url: `/pagesActivity/discountActivity/index`
        })
        return
      }
      this.downOrderType = index
      if (index === 1) {
        const rec = [...this.receive]
        this.receive = []
        rec.forEach(item => {
          this.$set(item, 'daishouMoney', '')
          this.$set(item, 'baojiaMoney', '')
          this.$set(item, 'daofuMoney', '')
        })
        this.$nextTick(() => {
          this.receive = rec
          console.log(this.receive)
          this.$forceUpdate()
        })
      }
    },
    timeSelect(e) {
      console.log(e)
      this.$nextTick(() => {
        this.defaultTime = e
        this.pickupOptionDateType = e[0]
        this.schedulePickUpTimeRangeType = e[1].split('-')[1]
        this.labelText = this.getTimeText()
        this.timePickerVisible = false
      })
    },
    getSenderInfo(address) {
      console.log(address)
      this.$nextTick(() => {
        this.send = address
        if (this.inDiscountBillActivity) {
          this.canSupportTwoHourOrder()
        }
      })
    },
    getDiscountBillActivity() {
      getDiscountBillActivityApi({}).then(res => {
        console.log('getDiscountBillActivityApi ===>', res)
        if (res.status) {
          this.inDiscountBillActivity = !!res.result
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
          this.inDiscountBillActivity = false
        }
        this.downOrderType = this.inDiscountBillActivity ? 1 : 2
        this.schedulePickUpTimeRangeType = this.inDiscountBillActivity ? 1 : ''
      })
    },
    canSupportTwoHourOrder() {
      if (!this.send || !this.send.phone || !this.send.name) return
      console.log('this.send', this.send)
      canSupportTwoHourOrderApi({
        receiveList: [],
        sender: this.send
      }).then(res => {
        if (res.status) {
          this.errMessage = ''
          const result = res.result || {}
          this.timeRangeList = result.twoHourRangeList || []
          if (this.downOrderType === 1 && this.schedulePickUpTimeRangeType >= 2 && this.timeRangeList.length === 0) {
            this.schedulePickUpTimeRangeType = 1
            this.pickupOptionDateType = ''
            this.defaultTime = []
            this.labelText = this.getTimeText()
            this.timeList = []
            uni.showToast({
              title: '当前地址暂不支持定时取服务，请选用当日取服务',
              icon: 'none',
              mask: true
            })
            return
          }
          this.timeList = []
          const today = dayjs(new Date()).format('YYYY-MM-DD')
          const tomorrow = dayjs(new Date())
            .add(1, 'd')
            .format('YYYY-MM-DD')
          const rt = this.days.map(item => {
            const prefix = item.value === DAILY_ENUMS.TODAY ? today : tomorrow
            const children = this.calTimes.filter(t => {
              const now = dayjs(new Date())
              const start = dayjs(`${prefix} ${t.min}:00`, 'YYYY-MM-DD HH:mm:ss')
              return now.isBefore(start)
            })
            if (children.length > 0 && item.value === DAILY_ENUMS.TODAY) {
              children.unshift({ label: '2小时内', value: 2 })
            } else {
            }
            return {
              ...item,
              children: children.map($0 => ({
                ...$0,
                value: `${item.value}-${$0.value}`
              }))
            }
          })
          this.timeList = rt
          if (this.timeList && this.timeList[0] && this.timeList[0].children && this.timeList[0].children.length > 0) {
            this.defaultTime = [this.timeList[0].value, this.timeList[0].children[0].value]
          } else if (
            this.timeList &&
            this.timeList[1] &&
            this.timeList[1].children &&
            this.timeList[1].children.length > 0
          ) {
            this.defaultTime = [this.timeList[1].value, this.timeList[1].children[0].value]
          }
          this.labelText = this.getTimeText()
          console.log(' this.timeList===>', this.timeList)
          console.log(' this.defaultTime===>', this.defaultTime)
        } else {
          this.pickupOptionDateType = ''
          this.defaultTime = []
          this.timeList = []
          this.timeRangeList = []
          this.labelText = this.getTimeText()
          if (this.downOrderType === 1 && this.schedulePickUpTimeRangeType >= 2 && res.statusCode === 902) {
            this.errMessage = '当前地址暂不支持定时取服务，请选用当日取服务'
            this.schedulePickUpTimeRangeType = 1
            uni.showToast({
              title: this.errMessage,
              icon: 'none',
              mask: true
            })
          }
          // uni.showToast({
          //   title: res.message,
          //   icon: 'none',
          //   mask: true
          // })
        }
      })
    },
    refreshIncrement() {
      this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    },
    // 获取新用户绑单引导
    async queryEaccountBindGuide() {
      try {
        const { status, result } = await eaccountBindGuideApi({ loginGuideFlag: false })
        if (status && result) {
          this.btnInfo = result
        }
      } catch {}
    },
    getCustomerUserInfoQuery() {
      getCustomerUserInfo()
        .then(res => {
          if (res.status) {
            const isRealName = res.result.realName
            const tags = res.result.tags
            this.SET_IS_SHOP_VERSION_USER(!!(tags === 9 || tags === '9') && isRealName)
            this.isShopeVersionUser = !!(tags === 9 || tags === '9') && isRealName
            console.log(this.isShopeVersionUser)
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          console.warn('查询用户基础资料失败', err)
        })
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    handleSupplierShow() {
      this.closePrintConfig()
      if (this.downOrderType === 1) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.setData({
        supplierVisible: !this.supplierVisible
      })
    },
    // 校验纯手机号不含固话
    // regMobile(mobile) {
    //   const reg = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/
    //   return reg.test(mobile)
    // },
    /**
     * 查询协议列表
     */
    async getEfaceList() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      uni.showLoading({
        title: '加载中',
        mask: true
      })
      queryEleNoForPrintApi({
        pageSize: this.pageSize,
        current: this.current,
        platformType: 4,
        excludeShare: true,
        platformId: 'LocalStore'
      })
        .then(res => {
          uni.hideLoading()
          if (res.status) {
            this.courierList = res.list
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          console.warn('查询电子面单列表出错', err)
        })
      queryEleNoForPrintApi({
        pageSize: this.pageSize,
        current: this.current,
        platformType: null,
        excludeShare: false,
        platformId: 'LocalStore'
      })
        .then(res => {
          uni.hideLoading()
          if (res.status) {
            this.efaceList = res.list
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          console.warn('查询电子面单列表出错', err)
        })
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone3389() {
      // if (!app.globalData.store.getters.mobile) {
      //   return
      // }
      this.state = this.$store.getters
      this.selectIncrement = uni.getStorageSync('selectIncrement') || []
      console.log('this.selectIncrement====================', this.selectIncrement)
      // this.handleCopyShow()
      this.getWalletRegisterQuery()
      this.setData({
        canSubmit: this.validateOrderInfo()
      })
    },

    /**
     * 跳转到编辑寄件人信息页面
     */
    async toEditSendInfo() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      console.log(this.send)
      this.closeNewSender()
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
      })
    },

    /**
     * 跳转到寄件人地址簿页面
     */
    async toSendAddressBook() {
      this.closeNewSender()
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }

      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=1&address=${encodeURIComponent(
          JSON.stringify(this.send)
        )}`
      })
    },

    // 选择供货商
    selectSupplier() {
      uni.navigateTo({
        url: `/pagesPackage/agentModel/mySupplier/mySupplier`
      })
    },

    // 确认提交给供货商
    async submitSupplierConfig() {
      this.closeSupplierPopup()
      const submitResult = this.submitResult
      let successCount = 0
      let failCount = 0
      const that = this
      let errorMessage = ''
      const bb = submitResult.map(async (item, index) => {
        if (item) {
          await sumbitProxyOrder({
            submitOrderRequest: JSON.stringify({
              id: item.kdgjOrderId,
              relationId: this.supplierItem.id
            })
          }).then(res => {
            if (res.status) {
              console.log(res)
              successCount += 1
            } else {
              failCount += 1
              errorMessage = res.message
            }
          })
        }
      })
      await Promise.all(bb)

      if (successCount === 0) {
        uni.navigateTo({
          url: `/my/submitResult/index?navigationTitle=提交给供货商&title=订单提交给供货商失败&errorMessage=${errorMessage}`
        })
      } else {
        uni.navigateTo({
          url: `/my/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=${successCount}&failNum=${failCount}`
        })
      }
    },

    // 关闭供货商弹窗
    closeSupplierPopup() {
      this.setData({
        supplierVisible: false
      })
    },
    // 快递员弹窗开关
    handleCourierShow() {
      this.closePrintConfig()
      if (this.downOrderType === 1) {
        uni.showToast({
          title: '"中通优惠寄"订单，暂不支持此功能。',
          icon: 'none',
          mask: true
        })
        return
      }
      this.saveOrder('courier')
    },

    // 打开直接打印弹窗
    handleNowPrint() {
      if (this.downOrderType !== 1 && !this.btnInfo?.hasElectronicAccountFlag) {
        this.$refs.handlerDialog.open()
        return
      }
      this.handlePrintConfig()
      if (
        this.downOrderType !== 1 &&
        (!this.efaceList || (Array.isArray(this.efaceList) && this.efaceList.length === 0))
      ) {
        this.$refs.handlerDialog.open()
        return false
      }
      this.setData({
        efaceShow: true
      })
    },

    // 关闭直接打印弹窗
    closePrintShow() {
      this.setData({
        nowPrintShow: false
      })
    },

    // 关闭打印设置
    closePrintConfig() {
      this.setData({
        printConfig: false
      })
    },

    // 打印设置开关
    async handlePrintConfig() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }

      this.setData({
        printConfig: !this.printConfig
      })
    },

    // 用户进入当前页的粘贴板提示
    handleCopyShow() {
      console.log('handleCopyShow')
      uni.getClipboardData({
        success: copyText => {
          console.log('copyText', copyText)
          if (
            // (copyText.data === uni.getStorageSync('copyData') && uni.getStorageSync('isUseCopyData')) ||
            !copyText.data
          ) {
            uni.showToast({
              title: '没有需要解析的内容，请前去复制内容',
              icon: 'none',
              mask: true
            })
            return
          }

          batchAnalysisAddressEnhancedApi({
            text: copyText.data
          }).then(res => {
            if (res.status) {
              const result = res.result && Array.isArray(res.result) ? res.result : []
              if (result.length > 0) {
                const item = result[0] ? result[0] : {}
                // const address = item.address ? item.address : {}
                parseAddAddress(item)
                if (!(item && item.province && item.city && item.district)) {
                  uni.showToast({
                    title: '解析失败，请确认复制内容符合要求',
                    icon: 'none',
                    mask: true
                  })
                  return
                }

                const temp = {
                  name: item.name,
                  phone:
                    app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
                      ? changeTel(item.phone)
                      : item.phone,
                  province: item.province,
                  city: item.city,
                  district: item.district,
                  address: item.address,
                  goodsType: '生活用品',
                  packageCount: 1,
                  weight: 1,
                  remark: ''
                }

                if (validateAddress(item.province, item.city, item.district) !== '') {
                  temp.province = ''
                  temp.city = ''
                  temp.district = ''
                  this.setData({
                    errorCopyAddress: true,
                    useText: '完善信息'
                  })
                } else {
                  this.setData({
                    errorCopyAddress: false
                  })
                }

                if (!isMobile(temp.phone) && !isMobileOrTelAndVirtualTel(temp.phone)) {
                  this.setData({
                    errorCopyPhone: true,
                    useText: '完善信息'
                  })
                } else {
                  this.setData({
                    errorCopyPhone: false
                  })
                }

                if (isBlank(temp.name) || isBlank(temp.address)) {
                  this.setData({
                    useText: '完善信息'
                  })
                }

                if (
                  validateAddress(item.province, item.city, item.district) === '' &&
                  (isMobile(item.phone) || isMobileOrTelAndVirtualTel(item.phone)) &&
                  !isBlank(temp.name) &&
                  !isBlank(temp.address) &&
                  temp.address.length > 4 &&
                  temp.address.length < 50
                ) {
                  this.setData({
                    errorCopyAddress: false,
                    errorCopyPhone: false,
                    useText: '确认使用'
                  })
                }

                this.handleCopyDialog()
                this.setData({
                  copyData: {
                    original: copyText.data,
                    handle: temp
                  }
                })
              }
            } else {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          })
        },
        fail: err => {
          console.log(err)
        }
      })
    },

    /** *
     * 粘贴板弹窗开关
     *
     * * */
    handleCopyDialog() {
      this.setData({
        copyDialogVisible: !this.copyDialogVisible
      })
    },

    // 关闭粘贴板弹窗
    closeCopyDialog() {
      uni.setStorage({
        key: 'copyData',
        data: this.copyData.original
      })
      uni.setStorage({
        key: 'isUseCopyData',
        data: true
      })
      this.handleCopyDialog()
    },

    // 编辑粘贴板信息
    editCopyAddress() {
      this.closeCopyDialog()
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=2&index=copy&address=${encodeURIComponent(
          JSON.stringify(this.copyData.handle)
        )}`
      })
    },

    /** *
     * 处理粘贴板数据
     * * */
    handCopyData() {
      const data = this

      if (data.useText === '完善信息') {
        this.editCopyAddress()
      }

      if (data.useText === '确认使用') {
        let receive = [...this.receive]
        if (receive[0].name) {
          receive.push(this.copyData.handle)
        } else {
          receive = [this.copyData.handle]
        }
        this.receive = receive
        this.canSubmit = true
        // this.setData({
        //     receive: receive,
        //     canSubmit: true
        // });
        this.closeCopyDialog()
      }
    },

    /**
     * 删除当前收件人
     */
    deleteReceive(e) {
      this.closeNewSender()
      const receive = [...this.receive]
      receive.splice(e.index, 1)
      this.setData({
        receive
      })
      this.$forceUpdate()
      console.log(this.receive)
    },
    closeTimePicker() {
      this.timePickerVisible = false
    },
    /**
     * 合作模式
     */
    editDownOrderType(e) {
      console.log('editDownOrderType==>', e)
      this.receive[e.index].downOrderType = e.detail
      const rec = [...this.receive]
      this.receive = []
      rec[e.index].daishouMoney = ''
      rec[e.index].baojiaMoney = ''
      rec[e.index].daofuMoney = ''
      this.$nextTick(() => {
        this.receive = rec
        this.$forceUpdate()
      })
    },
    /**
     * 绑定用户输入的备注
     */
    editRemark(e) {
      const remark = `receive[${e.index}].remark`
      this.receive[e.index].remark = e.detail.value
    },

    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
      this.closeNewSender()
      const rec = [...this.receive]
      this.setData({
        receive: []
      })
      let index = e.index || 0
      index = Number(index)
      if (rec && Array.isArray(rec) && Number(rec.length) > index) {
        rec[index].cod = e.detail.cod
        rec[index].weight = e.detail.weight
        rec[index].goodsType = e.detail.goodsType
        rec[index].packageCount = e.detail.packageCount
        rec[index].daishouMoney = e.detail.daishouMoney
        rec[index].baojiaMoney = e.detail.baojiaMoney
        rec[index].daofuMoney = e.detail.daofuMoney
        rec[index].packageCartonId = e.detail.packageCartonId
        rec[index].packageCartonTxt = e.detail.packageCartonTxt
        let remark = rec[index].remark || ''
        const pinStr = '(纸箱+泡沫箱)'
        if (remark.indexOf(pinStr) !== -1) {
          const jieStr = this.removeBeforeSubstring(remark, pinStr)
          if (e.detail.packageCartonId) {
            remark = `${e.detail.packageCartonTxt} ${jieStr}`
          } else {
            remark = jieStr
          }
        } else if (e.detail.packageCartonId) {
          remark = `${e.detail.packageCartonTxt} ${remark}`
        }
        rec[index].remark = remark
        this.$nextTick(() => {
          this.setData({
            receive: rec
          })
        })
      }
      // console.log(this.receive)
    },
    removeBeforeSubstring(str, substr) {
      return str.includes(substr) ? str.slice(str.indexOf(substr) + substr.length) : str
    },

    /**
     * 打开地址解析说明
     */
    openExplain() {
      this.setData({
        explainVisible: true
      })
    },

    /**
     * 关闭地址解析说明
     */
    closeExplain() {
      this.setData({
        explainVisible: false
      })
    },

    /**
     * 下单成功后。“直接打印”后续处理
     */
    async submitPrint() {
      const orderIds = this.submitResult.map(item => {
        return item.orderId
      })
      const privacyList = this.privateList
        .filter(item => {
          return item.checked
        })
        .map(item => item.value)
      const eface = this.efaceList[this.selectEface]
      const appreciationList = []
      let tbSheetInfo = {
        expressCode: '',
        sendProv: '',
        sendCity: '',
        sendCountry: '',
        sendAddress: '',
        siteCode: '',
        shopId: '',
        sheetType: '',
        taobaoAppreciationCode: '',
        taobaoAppreciationName: '',
        taoBaoAppreciationParmInfos: []
      }
      if (eface && eface.type === 'cainiao') {
        tbSheetInfo = {
          expressCode: eface.expressCode,
          sendProv: eface.shipInfos[0].sendProv,
          sendCity: eface.shipInfos[0].sendCity,
          sendCountry: eface.shipInfos[0].sendCountry,
          sendAddress: eface.shipInfos[0].sendAddress,
          siteCode: eface.siteCode,
          shopId: eface.shopId,
          sheetType: eface.segmentInfo.sheetType,
          taobaoAppreciationCode: '',
          taobaoAppreciationName: '',
          taoBaoAppreciationParmInfos: []
        }
      }
      const serviceInfos = this.efaceList[this.selectEface].segmentInfo
        ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || []
        : []
      serviceInfos.forEach(item => {
        if (item.isSelected) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: null,
            apperciationParmType: null
          })
        }
      })
      console.log(appreciationList)
      // const appreciationList = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
      //          // const printTemplate = await userSettingTemplage.getTemplate();
      // const that = this;
      // console.log('printTemplate: --- ', printTemplate); // 如果接口加载失败并且用户没有选择电子面单的情况下，电子面单类型是未知的
      // // ‘electronicType’是后端是新增的字段，如果是之前没有设置过，则服务端默认返回-1

      // const electronicType = this.faceAccount ? this.faceAccount.electronicType : -1; // 如果是星联面单模板并且电子面单账号是非普通电子面单，则提示用户

      // if (((printTemplate && printTemplate.templateName) || '').indexOf('星联') > 0 && electronicType === 0) {
      //     uni.showToast({
      //         title: '非普通电子面单无法使用星联模板，请更换打印模板',
      //         icon: 'none',
      //         duration: 4000
      //     });
      //     return;
      // }
      console.log('app.globalData:', app.globalData)
      let supportFlag = false
      const name =
        app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel
      if (app.globalData.store.getters.userLastPrinter.flag === 0) {
        app.globalData.supportPrinters.forEach(function(e) {
          console.log('printName:', name)
          console.log('e:', e)
          console.log('name.indexOf(printName):', name.indexOf(e))
          if (name.indexOf(e) >= 0) {
            supportFlag = true
          }
        })
        if (!supportFlag) {
          uni.showModal({
            title: '温馨提示',
            content: '该打印机不兼容，请连接适配打印机进行打印',
            cancelText: '我知道了',
            confirmText: '链接帮助',
            cancelColor: '#666666',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pagesPackage/center/page/connectedHelp/connectedHelp'
                })
              } else if (res.cancel) {
              }
            }
          })
          return false
        }
      }
      const param = {
        orderIds: JSON.stringify(orderIds),
        expressNo: eface?.expressCode || eface?.expressNo || 'ZTO',
        sheetMode: app.globalData.store.getters.printTemplate
          ? app.globalData.store.getters.printTemplate.sheetMode
          : 'PRINT_SHEET',
        privacyList: JSON.stringify(privacyList),
        appreciationParmInfos: JSON.stringify(appreciationList),
        tbSheetInfo: JSON.stringify(tbSheetInfo),
        staffCode: eface?.type === 'xie' ? eface?.staffCode : '',
        offLineSheetId: eface?.type === 'pu' ? eface?.companyId : eface?.type === 'cainiao' ? eface?.id : '',
        eOrderType: eface?.type === 'pu' ? 1 : eface?.type === 'cainiao' ? 2 : eface?.type === 'xie' ? 4 : '',
        deviceId:
          app.globalData.store.getters.userLastPrinter.flag == 0
            ? null
            : app.globalData.store.getters.userLastPrinter.deviceId,
        pFlag: app.globalData.store.getters.userLastPrinter.flag,
        qrcodeId:
          app.globalData.store.getters.userLastPrinter.flag == 2
            ? app.globalData.store.getters.userLastPrinter.qrcodeId
            : '',
        userNickName: app.globalData.store.getters.userName,
        printerName:
          app.globalData.store.getters.userLastPrinter.name ||
          app.globalData.store.getters.userLastPrinter.deviceLabel ||
          null,
        shareId: eface?.shareFlag ? (eface?.type === 'pu' ? eface?.electronicId : eface?.id) : null,
        version: '4',
        shareSheetType: eface?.shareFrom || '',
        takeSiteName: eface?.siteName || '',
        takeSiteCode: eface?.siteCode || '',
        payType:
          eface?.expressNo === 'SF' || eface?.expressNo === 'EMS' || eface?.expressNo === 'ZJS'
            ? eface?.selectType
              ? 3
              : 1
            : 3
      } // flag为‘0’标识蓝牙打印机，否则为云打印
      // 如果是云打印，把数据提交给后端，后端返回结果，整个打印流程就结束了
      // 如果是蓝牙打印，前端把打印数据发送给服务端，服务端生成相应的CPCL指令，前端根据指令调用打印机打印
      const res =
        app.globalData.store.getters.userLastPrinter.flag == 0 ? await printOrders(param) : await doPrint(param)
      console.log('打印返回:', res)
      try {
        this.nowPrintShow = false
        if (res.status) {
          const printResult = res.result // 云打印结果处理

          if (
            app.globalData.store.getters.userLastPrinter.flag != 0 &&
            res.result &&
            res.result.realNameList &&
            Array.isArray(res.result.realNameList) &&
            res.result.realNameList.length > 0
          ) {
            console.log('进入realNameList')
            const realName = []
            const list = res.result.realNameList || []
            list.forEach((item, index) => {
              realName.push(item)
            })
            uni.showModal({
              title: '打印异常提示',
              content:
                realName.length === 1
                  ? '您提交的订单中寄件人手机号未实名,无法使用云打印打单。'
                  : `您提交的订单中有${list.length}个寄件人手机号未实名,无法使用云打印打单。`,
              cancelText: '暂不打印',
              confirmText: '立即实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                uni.hideLoading()

                if (res.confirm) {
                  // 跳转到“实名认证”页面
                  uni.navigateTo({
                    url: `/my/realName/realName?from=newOrder&realList=${JSON.stringify(encodeURIComponent(realName))}`
                  })
                } else if (res.cancel) {
                  // 跳转到“待打印”页面
                  uni.switchTab({
                    url: '/pages/printing/printing'
                  })
                }
              }
            })
            uni.hideLoading()
            return
          } // 蓝牙打印

          // let printSuccess = 0 // 获取用户当前操作系统

          const userSystem = app.globalData.userSystem
          let isIOS = false

          if (userSystem.indexOf('IOS') >= 0) {
            isIOS = true
          } // 安卓打印列表数据

          const andriodList = []

          if (printResult !== undefined && printResult !== '' && printResult !== null) {
            const printList =
              printResult.printEntityList && Array.isArray(printResult.printEntityList)
                ? printResult.printEntityList
                : []

            for (let i = 0; i < printList.length; i++) {
              const thisPrintParam = printList[i] // 打印区域内容

              const contents = thisPrintParam.contents
              const current = new Date()
              const titleArr = []
              const titles = contents[0].data.shippingOptions || []
              titles.forEach(item => {
                let title = ''
                if (item.title === '到付') {
                  title = `${item.title}：${item.toPayMoney}`
                  titleArr.push(title)
                }
                if (item.title === '代收') {
                  title = `${item.title}：${item.collectionMoney}`
                  titleArr.push(title)
                }
                if (item.title === '保价') {
                  title = `${item.title}：${item.freightMoney}`
                  titleArr.push(title)
                }
              })
              // if (title === '到付' || title === '代收' || title === '保价') {
              //     title = title + '：' + contents[0].data.shippingOption.services.codAmount;
              // }

              const sender = contents[0].data.sender || {
                address: {
                  city: null,
                  detail: null,
                  district: null,
                  province: null,
                  town: null
                },
                company: null,
                mobile: null,
                name: null,
                phone: null
              }
              const rec = contents[0].data.recipient || {
                address: {
                  city: null,
                  detail: null,
                  district: null,
                  province: null,
                  town: null
                },
                company: null,
                mobile: null,
                name: null,
                phone: null
              }
              const order = {
                cpcl: thisPrintParam.printCPCL || null,
                printCPCLToBase64: thisPrintParam.printCPCLToBase64 || null,
                billCode: contents[0].data.waybillCode,
                orderType: JSON.stringify(titleArr),
                showBillCode: contents[0].data.showBillCode,
                goods: contents[1] && contents[1].data.order ? contents[1].data.order.goodsTitleAndNum : null,
                sellerRemark:
                  contents[1] && contents[1].data.order && contents[1].data.order.sellerRemark
                    ? contents[1].data.order.sellerRemark
                    : '',
                tid: contents[1] && contents[1].data.order ? contents[1].data.order.tid : null,
                bigPen: contents[0].data.routingInfo ? contents[0].data.routingInfo.routeCode : null,
                packgeName:
                  contents[0].data.routingInfo && contents[0].data.routingInfo.consolidation
                    ? contents[0].data.routingInfo.consolidation.name
                    : '',
                printDate: utils.formatDate(current, '-', 'date'),
                recMan: rec.name || '',
                recPhone: contents[0].data.recipient
                  ? rec.mobile == null
                    ? rec.phone.replace(/♥/g, '*')
                    : rec.mobile.replace(/♥/g, '*')
                  : null,
                recAddress: rec.address.province + rec.address.city + rec.address.district + rec.address.detail,
                sendMan: sender.name || '',
                sendPhone: contents[0].data.sender ? (sender.mobile == null ? sender.phone : sender.mobile) : '',
                sendAddress:
                  sender.address.province + sender.address.city + sender.address.district + sender.address.detail,
                printTime: utils.formatDate(current, '-', 'time'),
                weight:
                  contents[0].data.order && contents[0].data.order.weight ? contents[0].data.order.weight / 1000 : '',
                collectionMoney: contents[0].data.order ? contents[0].data.order.collectionMoney : '',
                freightMoney: contents[0].data.order ? contents[0].data.order.freightMoney : '',
                topayMoney: contents[0].data.order ? contents[0].data.order.topayMoney : ''
              }
              console.log('发送给打印机的参数：', order)
              let time = 0
              if (
                app.globalData.store.getters.grayMap &&
                app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
              ) {
                time = app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
              }
              console.log('打印间隔：', time)
              if (isIOS) {
                const ble = new BleUtil()

                try {
                  if (time) {
                    await ble.print(order, isIOS)
                    // printSuccess++
                  } else {
                    setTimeout(async () => {
                      await ble.print(order, isIOS)
                      // printSuccess++
                    }, time)
                  }
                } catch (e) {
                  console.warn(e)
                }
              } else {
                try {
                  if (time) {
                    const ble = new BleUtil()
                    // andriodList.push(order);
                    await ble.print([order], isIOS)
                    // printSuccess++
                  } else {
                    setTimeout(async () => {
                      const ble = new BleUtil()
                      // andriodList.push(order);
                      await ble.print([order], isIOS)
                      // printSuccess++
                    }, time)
                  }
                } catch (e) {
                  console.warn(e)
                }
              }
            }
          } // 打印安卓订单

          let msg = '打印失败'
          const errList = printResult.errorList && Array.isArray(printResult.errorList) ? printResult.errorList : []
          const errorCount = errList && Array.isArray(errList) ? errList.length : []
          let errMsg = '' // 判断是否连接云打印

          if (printResult.successOrdersNum > 0 && app.globalData.store.getters.userLastPrinter.flag == 0) {
            msg = `打印成功${printResult.successOrdersNum}条，失败${printResult.failOrdersNum}条`
          } else {
            if (errorCount > 0) {
              // 云打印设备离线 提醒
              errMsg = errList[0].message

              if (errMsg.indexOf('离线') !== -1) {
                uni.showModal({
                  title: '打印失败',
                  content: `云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作`,
                  cancelText: '换打印机',
                  confirmText: '查看订单',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.switchTab({
                        url: '/pages/printing/printing'
                      })
                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                      })
                    }
                  }
                })
                uni.hideLoading()
                return
              }
            }

            // printSuccess = Number(orderIds.length) - Number(errorCount)
            if (errMsg) {
              errMsg = `\n原因:${errMsg}`
            }
            msg = `打印成功${printResult.successOrdersNum}条，失败${printResult.failOrdersNum}条${errMsg}`
          }
          const errMsgList = errList.filter(item => item.message.indexOf('优惠寄运费余额不足') > -1)
          if (errMsgList && errMsgList.length > 0) {
            msg += '，优惠寄运费余额不足'
          }
          if (errorCount > 0) {
            if (printResult.successOrdersNum === 0) {
              const params = {
                title: '提示',
                content: msg,
                confirmText: '失败订单',
                confirmColor: '#0659EE',
                showCancel: false,
                success: res => {
                  uni.hideLoading()

                  if (res.confirm) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  } else if (res.cancel) {
                    //
                  }
                }
              }

              if (errMsg.indexOf('面单余额已用完') !== -1) {
                params.content = errMsg
                params.showCancel = true
                params.cancelText = '拨打电话'
                params.cancelColor = '#333333'

                params.success = modalRes => {
                  if (modalRes.confirm) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  } else if (modalRes.cancel) {
                    uni.makePhoneCall({
                      phoneNumber: errList[0].staffMobile
                    })
                  }
                }
              }

              uni.showModal(params)
            } else {
              uni.showModal({
                title: '提示',
                content: msg,
                cancelText: '失败订单',
                confirmText: '成功订单',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: res => {
                  uni.hideLoading()

                  if (res.confirm) {
                    uni.navigateTo({
                      url: `/my/orderRecord/index?orderIds=${JSON.stringify(orderIds)}`
                    })
                  } else if (res.cancel) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  }
                }
              })
            }
          } else {
            uni.hideLoading()
            uni.navigateTo({
              url: `/my/orderRecord/index?orderIds=${JSON.stringify(orderIds)}`
            })
          } // 判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

          if (!app.globalData.store.getters.keepAlived) {
            setTimeout(() => {
              console.log('断开打印机。。。。。。')
              bleUtil.closeBL()
            }, 6000 * printResult.successOrdersNum)
          } // 事件监听蓝牙打印

          utils.event.on('changeRepeatTag', () => {
            uni.hideLoading()
          }) // 如果云打印不要监听时间,初始化repeatTag,隐藏loading

          if (app.globalData.store.getters.userLastPrinter.flag != 0) {
            uni.hideLoading()
          }

          return
        } // 返回false,根据message内容判断(目前两种情况:1.云打印设备离线 2.发件人手机号未实名),提示不同弹窗

        if (res.message === '请设置默认寄件人地址') {
          uni.navigateTo({
            url: '/pagesActivity/sendAddressBook/sendAddressBook'
          })
        }

        if (res.message.indexOf('未实名') > -1) {
          uni.hideLoading()
          uni.showModal({
            title: '温馨提示',
            content: `您的实名信息已失效，请重新
填写实名信息`,
            cancelText: '取消',
            confirmText: '去实名',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                app.globalData.putPreloadData(
                  'apply',
                  Promise.all([
                    getStaffInfoByCode({
                      request: JSON.stringify({
                        staffCode: this.faceAccount.sheetAccount
                      })
                    }),
                    getCustomerUserInfo()
                  ])
                )
                app.globalData.query = {}
                uni.navigateTo({
                  url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.faceAccount.sheetAccount}&from=realName`
                })
              } else if (res.cancel) {
              }
            }
          })
          return
        }

        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success(res) {
            if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pagesActivity/sendAddressBook/sendAddressBook'
                })
              }
            }

            uni.hideLoading()
          }
        }) // 打印结束 释放按钮

        app.globalData.isPrintOk = false
      } catch (e) {
        console.warn('调用打印接口失败：', e)
      }

      uni.hideLoading()
    },

    /**
     * 提交给快递员打印
     */
    submitToCourier() {
      // 参数拼接（包含快递员信息、订单信息）
      const arr = []
      console.log(this.courierList[this.selectCourier])
      // const appreciationList = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
      const appreciationList = []
      // const selectedService = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
      const objs = this.courierList[this.selectCourier] || {}
      const serviceInfos = objs.segmentInfo ? objs.segmentInfo.serviceInfos || [] : []
      serviceInfos.forEach(item => {
        if (item.isSelected) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: null,
            apperciationParmType: null
          })
        }
      })
      console.log(appreciationList)
      this.submitResult.map(item => {
        arr.push({
          // 订单code
          orderNumber: item.orderCode,
          // 快递员信息
          payType: this.courierList[this.selectCourier].payType
            ? this.courierList[this.selectCourier].payType.toString()
            : '3',
          empCode: this.courierList[this.selectCourier].staffCode,
          staffName: this.courierList[this.selectCourier].staffName,
          appreciationParmInfos: appreciationList,
          // 运单状态
          status: '0'
        })
      }) // 生成掌中通运单

      zztOrderNumberBat({
        orders: JSON.stringify({
          orderNumbersVO: arr
        }),
        version: '4'
      }).then(res => {
        this.courierShow = false
        if (res.status) {
          let errMessage = `订单提交成功${res.result.successCount}条，失败${res.result.failCount}条`
          const params = {
            title: '提示',
            content: errMessage,
            cancelText: '继续寄件',
            confirmText: '查看订单',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success: res => {
              if (res.confirm) {
                uni.switchTab({
                  url: '/pages/printing/printing'
                })
              } else if (res.cancel) {
                this.setData({
                  canSubmit: false
                })
              }
            }
          }

          if (Number(res.result.successCount) === 0) {
            if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
              errMessage += `\n原因:${res.result.failList[0].message}`
            } else {
              errMessage = res.result.failList[0].message
              params.cancelText = '拨打电话'
              params.cancelColor = '#333333'
              params.confirmText = '查看订单'
              params.confirmColor = '#0659EE'
              params.showCancel = true

              params.success = modalRes => {
                if (modalRes.confirm) {
                  uni.switchTab({
                    url: '/pages/printing/printing'
                  })
                } else if (modalRes.cancel) {
                  uni.makePhoneCall({
                    phoneNumber: res.result.failList[0].staffMobile
                  })
                }
              }
            }

            params.content = errMessage
            uni.showModal(params)
          } else {
            uni.hideLoading()
            // 提交成功落地页
            uni.navigateTo({
              url: `/my/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${res.result.successCount}&failNum=${res.result.failCount}`
            })
          }
          uni.hideLoading()
        } else {
          uni.hideLoading()
          if (res.message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新
填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                uni.hideLoading()

                if (res.confirm) {
                  // 跳转到“申请协议关系”页面
                  app.globalData.putPreloadData(
                    'apply',
                    Promise.all([
                      getStaffInfoByCode({
                        request: JSON.stringify({
                          staffCode: arr[0].empCode
                        })
                      }),
                      getCustomerUserInfo()
                    ])
                  )
                  app.globalData.query = {}
                  uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${arr[0].empCode}&from=realName`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }

          uni.showModal({
            title: '提示',
            content: res.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
        }
      })
    },
    // 下单前-校验余额
    async validFreightMoney() {
      const loginResult = await this.$handleUserLogin()
      if (!loginResult) return false

      // 处理每个收货地址，生成请求参数并调用API
      const requests = this.receive.map(item => {
        const params = {
          receiveProvince: item && item.province ? item.province : null,
          receiveCity: item.city,
          receiveDistrict: item.district,
          sendProvince: this.send.province,
          sendCity: this.send.city,
          sendDistrict: this.send.district,
          platformId: 'LocalStore',
          pickupType: this.schedulePickUpTimeRangeType === 1 ? 1 : 2
        }
        return getPriceApi(params)
      })

      try {
        uni.showLoading({
          title: '',
          mask: true
        })
        // 并行发送所有请求
        const responses = await Promise.all(requests)

        // 计算总费用和可用余额
        let totalFee = 0
        let freightBalance = 0

        responses.forEach(res => {
          if (res && res.status && res.result) {
            const totalFeeCur = res.result.totalFee || 0
            totalFee = accAdd(totalFee, totalFeeCur)
            freightBalance = res.result.freightBalance || 0
          } else {
            throw new Error(res.message)
          }
        })
        this.freightBalance = freightBalance
        // 校验余额是否足够
        if (totalFee > freightBalance) {
          this.canAffordOrder = false
          this.$refs.freightPop.open(freightBalance, true)
          return false
        }

        return true
      } catch (error) {
        console.log('校验余额过程中出错:', error.message)
        uni.showToast({
          title: error.message,
          icon: 'none',
          mask: true
        })
        return false
        // return true
      } finally {
        uni.hideLoading({ noConflict: true })
      }
    },
    clearReceiveInfo() {
      this.submitResult = []
      this.canSubmit = false
      this.receive = [
        {
          goodsType: '生活用品',
          packageCount: 1,
          weight: 1,
          remark: ''
        }
      ]
    },
    // 保存订单
    async saveOrder(type, cancelTakeCode = false) {
      const loginResult = await this.$handleUserLogin()
      if (!loginResult) return
      if (this.downOrderType === 1 && !this.schedulePickUpTimeRangeType) {
        uni.showToast({
          title: '"中通优惠寄"订单请选择取件类型',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.downOrderType === 1 && this.schedulePickUpTimeRangeType === 2 && !this.pickupOptionDateType) {
        uni.showToast({
          title: '"中通优惠寄"订单定时取，请选择时间。',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.downOrderType === 1 && this.schedulePickUpTimeRangeType >= 2 && this.timeList.length === 0) {
        uni.showToast({
          title: '当前地址暂不支持定时取服务，请选用当日取服务',
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.errMessage) {
        uni.showToast({
          title: this.errMessage,
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.downOrderType === 1 && !cancelTakeCode) {
        const isValid = await this.validFreightMoney()
        if (!isValid) return
      }

      const senderInfo = {
        sendMan: this.send.name,
        sendMobile:
          app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
            ? changeTel(this.send.phone)
            : this.send.phone,
        sendProvince: this.send.province,
        sendCity: this.send.city,
        sendCounty: this.send.district,
        sendAddress: this.send.address
      } // 收件信息列表

      const recInfoList = this.receive.map(item => {
        return {
          recMan: item.name,
          recMobile:
            app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
              ? changeTel(item.phone)
              : item.phone,
          recProvince: item && item.province ? item.province : null,
          recCity: item.city,
          recCounty: item.district,
          recAddress: item.address,
          goodsType: item.goodsType,
          packageTotal: item.packageCount,
          sellerMessage: item.remark,
          weight: item.weight,
          collectionMoney: item.daishouMoney ? parseFloat(item.daishouMoney) : null,
          freightMoney: item.baojiaMoney ? parseFloat(item.baojiaMoney) : null,
          topayMoney: item.daofuMoney ? parseFloat(item.daofuMoney) : null
        }
      })
      this.from = ''
      this.newOrderObj = null
      if (type === 'print') {
        console.log(this.receive)
        const orderList = recInfoList.map(item => {
          const orderIncrementInfos = []
          if (item.collectionMoney) {
            orderIncrementInfos.push({
              incrementName: '代收货款',
              incrementType: '12',
              incrementValue: item.collectionMoney
            })
          }
          if (item.freightMoney) {
            orderIncrementInfos.push({
              incrementName: '保价',
              incrementType: '14',
              incrementValue: item.freightMoney
            })
          }
          if (item.topayMoney) {
            orderIncrementInfos.push({
              incrementName: '到付',
              incrementType: '13',
              incrementValue: item.topayMoney
            })
          }
          return {
            downOrderType: this.downOrderType,
            schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType,
            pickupOptionDateType: this.pickupOptionDateType,
            orderIncrementInfos
          }
        })
        this.printData = [...orderList]
        this.isGetMail = false
        this.isBatchPrint = orderList && orderList.length > 1
        if (this.isBatchPrint || this.downOrderType === 1) {
          this.selectIncrement = []
        }
        this.isRepeat = false
        this.isCourier = false
        this.btnList = [
          {
            name: '立即打印',
            event: 'print',
            active: true
          }
        ]
        this.from = 'newOrder'
        this.newOrderObj = {
          senderInfo,
          recInfoList,
          downOrderType: this.downOrderType,
          schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType,
          pickupOptionDateType: this.pickupOptionDateType
        }
        this.printPopVisible = true
        return
      }
      uni.showLoading({
        title: '保存订单',
        mask: true
      })
      // 发起新增订单请求
      const res = await addOrderMiniNew({
        senderInfo: JSON.stringify(senderInfo),
        recInfoList: JSON.stringify(recInfoList),
        downOrderType: this.downOrderType,
        schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType,
        pickupOptionDateType: this.pickupOptionDateType
      }) // 标识已经收、寄件信息已经下过单了

      this.setData({
        orderDataIsUse: true
      })
      if (res.status) {
        uni.setStorageSync('newOrder', 'true') // 订单列表(订单id、code)

        let orderList = res.result // 存储订单信息列表
        orderList = orderList.map(item => {
          return {
            ...item,
            downOrderType: this.downOrderType
          }
        })
        uni.setStorageSync('printOrderList', JSON.stringify(orderList))
        uni.setStorageSync('newOrderRecieve', [
          {
            goodsType: '生活用品',
            packageCount: 1,
            weight: 1,
            remark: ''
          }
        ])
        if (type === 'print') {
          uni.hideLoading({ noConflict: true })
          this.printData = [...orderList]
          this.isGetMail = false
          this.isBatchPrint = orderList && orderList.length > 1
          if (this.isBatchPrint || this.downOrderType === 1) {
            this.selectIncrement = []
          }
          this.isRepeat = false
          this.isCourier = false
          this.btnList = [
            {
              name: '立即打印',
              event: 'print',
              active: true
            }
          ]
          this.setData({
            submitResult: [],
            canSubmit: false,
            receive: [
              {
                goodsType: '生活用品',
                packageCount: 1,
                weight: 1,
                remark: ''
              }
            ]
          })
          this.printPopVisible = true
        } else if (type === 'courier') {
          uni.hideLoading({ noConflict: true })
          this.printData = [...orderList]
          this.isGetMail = false
          this.isBatchPrint = orderList && orderList.length > 1
          this.isRepeat = false
          this.isCourier = true
          this.btnList = [
            {
              name: '确认',
              event: 'print',
              active: true
            }
          ]
          this.setData({
            submitResult: [],
            canSubmit: false,
            receive: [
              {
                goodsType: '生活用品',
                packageCount: 1,
                weight: 1,
                remark: ''
              }
            ]
          })
          this.printPopVisible = true
        } else {
          if (this.downOrderType === 1 && !cancelTakeCode) {
            uni.showToast({
              title: '订单保存成功',
              icon: 'none',
              mask: true
            })
            const result = await this.batchPreTakeBill(res.result ? res.result : [])
            console.log('result', result)
            if (!result) return
            if (result?.errorList && result?.errorList?.length > 0) {
              uni.hideLoading({ noConflict: true })

              const errMsgList = result.errorList.filter(item => item.message.indexOf('优惠寄运费余额不足') > -1)
              console.log(errMsgList)
              if (errMsgList && errMsgList.length > 0) {
                uni.showModal({
                  title: '“管家钱包-优惠寄运费”余额不足',
                  content: '当前参与的“中通优惠寄”活动，需钱包“优惠寄运费”余额充足才可打单发货，现在去充值？',
                  cancelText: '取消',
                  confirmText: '去充值',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success: res => {
                    if (res.confirm) {
                      //
                      uni.navigateTo({
                        url: '/pagesActivity/freightRecharge/index'
                      })
                    } else if (res.cancel) {
                    }
                  }
                })
                return
              }
              this.getWalletRegisterQuery()
              this.setData(
                {
                  submitResult: [],
                  canSubmit: false,
                  receive: [
                    {
                      goodsType: '生活用品',
                      packageCount: 1,
                      weight: 1,
                      remark: ''
                    }
                  ]
                },
                () => {
                  uni.showModal({
                    title: '',
                    content: result.errorList[0].message,
                    cancelText: '立即查看',
                    confirmText: '继续下单',
                    cancelColor: '#333333',
                    confirmColor: '#0659EE',
                    success: res => {
                      if (res.confirm) {
                        //
                      } else if (res.cancel) {
                        uni.switchTab({
                          url: '/pages/printing/printing'
                        })
                      }
                    }
                  })
                }
              )

              return
            }
            this.getWalletRegisterQuery()
          }
          uni.hideLoading({ noConflict: true })
          this.setData(
            {
              submitResult: [],
              canSubmit: false,
              receive: [
                {
                  goodsType: '生活用品',
                  packageCount: 1,
                  weight: 1,
                  remark: ''
                }
              ]
            },
            () => {
              uni.showModal({
                title: '',
                content: res.message,
                cancelText: '立即查看',
                confirmText: '继续下单',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: res => {
                  if (res.confirm) {
                    //
                  } else if (res.cancel) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  }
                }
              })
            }
          )
        }
      } else {
        uni.hideLoading({ noConflict: true })
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    },
    /**
     * 优惠寄提前取号
     * @param list
     */
    async batchPreTakeBill(list) {
      if (!list || list.length === 0) return
      let taskCode
      const res = await batchPreTakeBillApi({
        headQuarterPrint: true,
        takeBillType: 1,
        orderPlatformId: 'LocalStore',
        orderIds: list.map(item => item.kdgjOrderId)
      })
      if (res.status) {
        taskCode = res.result.taskCode
      } else if (res.statusCode === 802 || res.statusCode === '802') {
        uni.hideLoading({ noConflict: true })
        uni.showModal({
          title: '“管家钱包-优惠寄运费”余额不足',
          content: '当前参与的“中通优惠寄”活动，需钱包“优惠寄运费”余额充足才可打单发货，现在去充值？',
          cancelText: '取消',
          confirmText: '立即充值',
          cancelColor: '#999DA3',
          confirmColor: '#006AFF',
          success: res => {
            if (res.confirm) {
              // 跳转充值
              uni.navigateTo({
                url: '/pagesActivity/freightRecharge/index'
              })
            } else if (res.cancel) {
            }
          }
        })
        return
      }
      if (!taskCode) return
      return await new Promise((resolve, reject) => {
        let times = 1
        const interval = setInterval(() => {
          if (times > 60) {
            clearInterval(interval)
            resolve()
          }
          batchPreTakeBillResultApi({ taskCode, times })
            .then(printRes => {
              if (printRes.status && printRes.result) {
                clearInterval(interval)
                resolve(printRes.result)
              } else if ([16006, 16003].includes(printRes.statusCode)) {
                clearInterval(interval)
                resolve()
              }
            })
            .catch(err => {
              if (!err) return
              // 监控1分钟
              if ([16006, 16003].includes(err.statusCode)) {
                clearInterval(interval)
                resolve()
              }
            })
          times += 1
        }, 1000)
      })
      // batchPreTakeBillApi()
    },
    // 余额校验前置
    async onSubmitOrder() {
      const isValid = await this.validFreightMoney()
      if (isValid) {
        this.submitOrder()
      }
    },
    /**
     * 提交订单
     * @param 触发改事件的信息对象
     */
    async submitOrder(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      // if (this.downOrderType === 1) {
      //   const isValid = await this.validFreightMoney()
      //   if (!isValid) return
      // }
      // 底部固定栏右边按钮文本，也是触发该事件的按钮文本

      const title = this.hobbyText
      if (title === '下单并打印') {
        if (this.downOrderType !== 1 && !this.btnInfo?.hasElectronicAccountFlag) {
          this.$refs.handlerDialog.open()
          return
        }
        if (
          this.downOrderType !== 1 &&
          (!this.efaceList || (this.efaceList && Array.isArray(this.efaceList) && this.efaceList.length === 0))
        ) {
          this.$refs.handlerDialog.open()
        } else {
          this.saveOrder('print')
        }
      }
      if (title === '提交给快递员打印') {
        if (this.downOrderType === 1) {
          uni.showToast({
            title: '"中通优惠寄"订单，暂不支持此功能。',
            icon: 'none',
            mask: true
          })
          return
        }
        this.saveOrder('courier')
      }
      if (title === '提交给供货商') {
        if (this.downOrderType === 1) {
          uni.showToast({
            title: '"中通优惠寄"订单，暂不支持此功能。',
            icon: 'none',
            mask: true
          })
          return
        }
        // uni.hideLoading()
        this.setData({
          supplierVisible: true
        })
      }

      // this.submitOrderRequest();
    },

    /**
     * 微信用户信息授权回调
     */
    getUserInfo(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        console.log('用户拒绝授权')
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.onShowClone3389({})
        })
        this.closeAuthPopup()
      })
    },

    /**
     * 连接打印机
     */
    async linkPrinter(printer) {
      uni.showLoading({
        title: '正在连接打印机',
        mask: true
      })

      if (!printer.flag || printer.flag == 0) {
        // 生成连接蓝牙需要的参数
        printer.characteristic = {
          indicate: null,
          notify: null,
          read: null,
          write: null
        }
        printer.serviceId = null
        printer.name = printer.name || printer.deviceLabel // 连接蓝牙

        await bleUtil.closeBL()
        await bleUtil
          .createBLEConnection(printer)
          .then(res => {
            this.saveDeviceDeploy(printer) // 监听蓝牙连接状态

            uni.onBLEConnectionStateChange(res => {
              console.log('蓝牙连接状态变化', res)

              if (!res.connected) {
                app.globalData.store.dispatch('setState', {
                  connectedPrinter: null
                })
              }
            })
          })
          .catch(err => {
            uni.showModal({
              showCancel: false,
              title: '连接失败',
              content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
            console.warn('连接蓝牙失败')
          })
      } else {
        if (
          app.globalData.store.getters.connectedPrinter &&
          (app.globalData.store.getters.connectedPrinter.flag == 0 ||
            !app.globalData.store.getters.connectedPrinter.flag)
        ) {
          await bleUtil.closeBL()
        }

        app.globalData.store.dispatch('setState', {
          userLastPrinter: printer,
          connectedPrinter: printer
        })
        uni.setStorageSync('userLastPrinter', printer)
      }

      uni.hideLoading()
    },

    // 保存打印机信息
    saveDeviceDeploy(printer) {
      const params = {
        deviceId: printer.deviceId,
        deviceLabel: printer.deviceLabel || printer.name,
        pFlag: 0
      }
      cloudPrintScan(params)
        .then(res => {})
        .catch(e => {})
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
    },

    //
    onClosePrinterList() {
      this.setData({
        printerListVisible: false
      })
    },

    /**
     * 连接蓝牙设备
     */
    async onLinkPrinter(e) {
      this.onClosePrinterList()

      try {
        const res = await bleUtil.checkBluetoothAdapterAvailable()

        if (res.available) {
          await this.linkPrinter(e.detail)

          if (!app.globalData.store.getters.connectedPrinter) {
            uni.showModal({
              title: '连接失败',
              content: '请检查打印设备是否开启或是否在通信范围内或是否有可用的服务',
              cancelText: '换打印机',
              confirmText: '知道了',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: res => {
                if (res.confirm) {
                  //
                } else if (res.cancel) {
                  uni.navigateTo({
                    url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                  })
                }
              }
            })
            return
          } // 连接后打印

          this.submitOrderRequest()
        } else {
          uni.showModal({
            showCancel: false,
            title: '提示',
            content: '手机蓝牙未开启,请前往开启',
            confirmColor: '#0659EE'
          })
        }
      } catch (err) {
        uni.showModal({
          showCancel: false,
          title: '提示',
          content: '手机蓝牙未开启,请前往开启',
          confirmColor: '#0659EE'
        })
      }
    },

    /**
     * 发起下单请求
     */
    async submitOrderRequest(type) {
      if (this.noClick) {
        this.noClick = false
        setTimeout(() => {
          this.noClick = true
        }, 2000)
      } else {
        return false
      }
      if (type === 'supplier' && !this.supplierItem) {
        uni.showToast({
          title: '请选择供货商',
          icon: 'none',
          mask: true
        })
        return
      }
      if (type === 'courier' && (this.selectCourier === null || this.selectCourier === '')) {
        uni.showToast({
          title: '请选择业务员',
          icon: 'none',
          mask: true
        })
        return
      }
      if (type === 'print') {
        if (!app.globalData.store.getters.connectedPrinter) {
          // 未连接 --> 自动连接 --> 打印
          try {
            // 判断蓝牙是否可用
            const res = await bleUtil.checkBluetoothAdapterAvailable()

            if (res.available) {
              if (app.globalData.store.getters.userLastPrinter) {
                // 连接过自动连接
                await this.linkPrinter(app.globalData.store.getters.userLastPrinter)

                if (!app.globalData.store.getters.connectedPrinter) {
                  return
                }

                f // 连接后打印
              } else {
                // 未连接过跳列表
                uni.hideLoading() // 搜索打印机
                uni.showToast({
                  title: '请选择打印机',
                  icon: 'none',
                  mask: true
                })
                return
                // this.setData({
                //     printerListVisible: true
                // });
              }
            } else {
              uni.hideLoading()
              uni.showModal({
                showCancel: false,
                title: '提示',
                content: '手机蓝牙未开启,请前往开启',
                confirmColor: '#0659EE'
              })
              return
            }
          } catch (err) {
            uni.hideLoading()
            uni.showModal({
              showCancel: false,
              title: '提示',
              content: '手机蓝牙未开启,请前往开启',
              confirmColor: '#0659EE'
            })
            return
          }
        }
      }
      uni.showLoading()
      // 生成下单参数
      const senderInfo = {
        sendMan: this.send.name,
        sendMobile:
          app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
            ? changeTel(this.send.phone)
            : this.send.phone,
        sendProvince: this.send.province,
        sendCity: this.send.city,
        sendCounty: this.send.district,
        sendAddress: this.send.address
      } // 收件信息列表

      const recInfoList = this.receive.map(item => {
        return {
          recMan: item.name,
          recMobile:
            app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit
              ? changeTel(item.phone)
              : item.phone,
          recProvince: item && item.province ? item.province : null,
          recCity: item.city,
          recCounty: item.district,
          recAddress: item.address,
          goodsType: item.goodsType,
          packageTotal: item.packageCount,
          sellerMessage: item.remark,
          weight: item.weight,
          collectionMoney: item.daishouMoney ? parseFloat(item.daishouMoney) : null,
          freightMoney: item.baojiaMoney ? parseFloat(item.baojiaMoney) : null,
          topayMoney: item.daofuMoney ? parseFloat(item.daofuMoney) : null
        }
      }) // 发起新增订单请求

      const res = await addOrderMiniNew({
        senderInfo: JSON.stringify(senderInfo),
        recInfoList: JSON.stringify(recInfoList)
      }) // 标识已经收、寄件信息已经下过单了

      this.setData({
        orderDataIsUse: true
      })

      if (res.status) {
        uni.setStorageSync('newOrder', 'true') // 订单列表(订单id、code)

        const orderList = res.result // 存储订单信息列表

        uni.setStorageSync('printOrderList', JSON.stringify(orderList))
        // uni.hideLoading();
        uni.setStorageSync('newOrderRecieve', [
          {
            goodsType: '生活用品',
            packageCount: 1,
            weight: 1,
            remark: ''
          }
        ])
        this.setData(
          {
            submitResult: orderList,
            canSubmit: false,
            receive: [
              {
                goodsType: '生活用品',
                packageCount: 1,
                weight: 1,
                remark: ''
              }
            ]
          },
          async () => {
            if (type === 'courier') {
              this.submitToCourier()
            } else if (type === 'print') {
              this.submitPrint()
              this.setOrUpdateUserPrintPrivacySetting()
            } else if (type === 'supplier') {
              this.submitSupplierConfig()
            }
          }
        )
      } else {
        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      }
    },

    /**
     * 获取订单信息
     */
    async getOrderInfo(id, shopId) {
      try {
        const res = await selectOrderInfoV2({
          id,
          shopId
        })
        if (res.status && res.result) {
          const orderInfo = res.result.orderInfo || {}
          orderInfo.shopName = res.result.shopName
          const sendAddress = {
            name: orderInfo.sendMan,
            phone: orderInfo.sendPhone || orderInfo.sendMobile,
            province: orderInfo.sendProvince,
            city: orderInfo.sendCity,
            district: orderInfo.sendCounty,
            address: orderInfo.sendAddress,
            isDefault: false
          }
          const recAddress = {
            name: orderInfo.recMan,
            phone: orderInfo.recPhone || orderInfo.recMobile,
            province: orderInfo.recProvince,
            city: orderInfo.recCity,
            district: orderInfo.recCounty,
            address: orderInfo.recAddress,
            goodsType: res.result.goodsInfo && res.result.goodsInfo.length > 0 ? res.result.goodsInfo[0]?.title : '',
            packageCount: res.result.goodsInfo && res.result.goodsInfo.length > 0 ? res.result.goodsInfo[0]?.num : '',
            remark: orderInfo.sellerMessage || '',
            weight: orderInfo.weight ? orderInfo.weight / 1000 : 1,
            daishouMoney: orderInfo.collectionMoney || '',
            baojiaMoney: orderInfo.freightMoney || '',
            daofuMoney: orderInfo.topayMoney || ''
            // cod: orderInfo.collectionMoney || null
          }
          this.setData(
            {
              send: sendAddress,
              receive: [recAddress]
            },
            () => {
              this.setData({
                canSubmit: this.validateOrderInfo()
              })
              this.defaultTime =
                orderInfo.downOrderType === 1
                  ? [
                      orderInfo.pickupOptionDateType,
                      `${orderInfo.pickupOptionDateType}-${orderInfo.schedulePickUpTimeRangeType}`
                    ]
                  : []
              this.canSupportTwoHourOrder()
            }
          )
        }
      } catch (err) {
        console.warn('订单详情', err)
      }
    },

    /**
     * 获取默认寄件人地址
     */
    async getDefaultSendAddress() {
      const res = await getDefaultSendAddress({})

      if (res.status) {
        this.setData({
          send: {
            id: res.result.id,
            name: res.result.senderName,
            phone: res.result.senderPhone || res.result.senderMobilePhone,
            province: res.result.senderProvince,
            city: res.result.senderCity,
            district: res.result.senderCountry,
            address: res.result.senderAddr,
            isDefault: res.result.isDefault === '1'
          }
        })
        this.canSupportTwoHourOrder()
      }
    },

    /**
     * 跳转到编辑收件人信息页面
     */
    async toEditReceiveInfo(e) {
      this.closeNewSender()
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      const index = e.index
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=2&index=${index}&address=${encodeURIComponent(
          JSON.stringify(this.receive[index])
        )}`
      })
    },

    /**
     * 跳转到添加收件人页面
     */
    async toAddReceiveInfo(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      uni.navigateTo({
        url: '/pagesActivity/newAddress/newAddress?mode=3'
      })
    },

    /**
     * 跳转到地址解析页面
     */
    toAddressAnalysis() {
      uni.navigateTo({
        url: '/my/addressAnalysis/addressAnalysis'
      })
    },

    /**
     * 跳转到收件人地址簿页面
     */
    async toReceiveAddressBook() {
      this.closeNewSender()
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }

      uni.navigateTo({
        url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=1'
      })
    },

    /**
     * 校验订单信息是否完整
     */
    validateOrderInfo() {
      // 校验寄件人信息
      const send = this.send ? this.send : {}

      if (
        isBlank(send.name) ||
        isBlank(send.phone) ||
        isBlank(send.province) ||
        isBlank(send.city) ||
        isBlank(send.district) ||
        isBlank(send.address)
      ) {
        return false
      } // 校验收件人信息

      const receive = this.receive && Array.isArray(this.receive) ? this.receive : []

      for (let i = 0; i < receive.length; i++) {
        const obj = receive[i] ? receive[i] : {}
        if (
          isBlank(obj.name) ||
          isBlank(obj.phone) ||
          isBlank(obj.province) ||
          isBlank(obj.city) ||
          isBlank(obj.district) ||
          isBlank(obj.address) ||
          isBlank(obj.goodsType)
        ) {
          return false
        }
      }

      return true
    },

    touchmove() {},

    catchtouchmove() {
      console.log('占位：函数 catchtouchmove 未声明')
    },
    goObjectInfo(e) {
      // 进入物品信息
      const index = e.index
      console.log('this.receive===>', this.receive)
      uni.navigateTo({
        url: `/pagesPackage/objectInfo/objectInfo?from=newOrder&index=${index}&downOrderType=${
          this.downOrderType
        }&address=${encodeURIComponent(JSON.stringify(this.receive[index]))}`
      })
    },
    blurTooltip() {
      this.efaceList.forEach(element => {
        this.$set(element, 'isShangRight', false)
      })
    },
    shareTips(item) {
      // const that = this
      if (item.isShangRight) {
        item.isShangRight = false
        return
      }
      this.blurTooltip()
      if (!item.shareFlag) {
        return
      }
      uni.showLoading()
      const params = {
        electronicAccount: item.type === 'xie' ? item.staffCode : item.companyId || '',
        expressNo: item.type === 'xie' ? 'ZTO' : item.expressNo || '',
        siteCode: item.type === 'xie' ? null : item.siteCode || '',
        eorderType: item.type === 'xie' ? 4 : item.sheetType,
        vendorCode: item.vendorCode,
        shopId: item.shopCode
      }
      getShareElectronicAccountAmountApi(params)
        .then(res => {
          uni.hideLoading()
          if (res.status && res.result) {
            item.contentRight = res.result.tip || ''
            item.isShangRight = !!item.contentRight
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          uni.showToast({
            title: err.message,
            icon: 'none',
            mask: true
          })
        })
    }
  }
}
</script>
<style lang="scss" scoped>
.position-relative {
  position: relative;
}
.range-type-wrap {
  padding: 30rpx;
  border-radius: 20rpx;
  background: #ffffff;
  margin-top: 20rpx;
  width: 650rpx;
  .range-type-list {
    padding-top: 6rpx;
    .range-type-col {
      padding: 23rpx 32rpx;
      border-radius: 24rpx;
      border: 2rpx solid #d8e0e7;
      margin-top: 18rpx;
      position: relative;
      display: flex;
      align-items: center;
      &.active {
        background-color: #f4faff;
        border: 2rpx solid #006aff;
        .range-type-col-title {
          color: #006aff;
        }
        .range-type-col-sub {
          color: #006aff;
        }
        .select-top-right-arrow {
          display: block;
        }
      }
      .select-top-right-arrow {
        position: absolute;
        top: 0;
        right: -2rpx;
        width: 50rpx;
        height: 42rpx;
        display: none;
      }
      .range-type-col-title {
        font-size: 28rpx;
        font-weight: 600;
        color: #1f2835;
        padding-right: 40rpx;
      }
      .range-type-col-sub {
        font-size: 28rpx;
        color: #7f8a96;
        flex: 1;
        display: flex;
        align-items: center;
        .right-arrow-icon {
          width: 20rpx;
          height: 20rpx;
        }
      }
    }
  }
}
.order-type-col {
  width: 650rpx;
  margin: 0 0 20rpx 0;
  padding: 20rpx 30rpx 20rpx;
  border-radius: 20rpx;
  background: #ffffff;
  position: relative;
  .operation-model {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .wallet-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 20rpx;
    .wallet-money {
      font-size: 24rpx;
      color: #5c626c;
      .warning-text {
        color: red;
      }
    }
    .go-recharge-btn {
      font-size: 24rpx;
      color: #006aff;
    }
  }
  .label {
    color: #333;
    font-size: 28rpx;
  }
  .tips {
    color: #ff9900;
    font-size: 22rpx;
    padding-top: 24rpx;
    padding-bottom: 20rpx;
    border-bottom: 1rpx solid #ebeced;
    &.no-border {
      border-bottom: none;
    }
  }
}
.btn-list {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .btn-list-col {
    padding: 8rpx 32rpx;
    font-size: 24rpx;
    color: #1f2835;
    border-radius: 351px;
    background: #f2f3f5;
    margin-left: 20rpx;
    &.active {
      background: #e6f0ff;
      font-size: 24rpx;
      font-weight: 500;
      color: #006aff;
    }
  }
}
.account-count-wen {
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.scroll-class {
  height: 700rpx;
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 400px;
  }
}
@media only screen and (min-width: 700px) {
  .scroll-class {
    height: 550px;
  }
}
.trangle {
  width: 0px;
  height: 0px;
  border-bottom: 24rpx solid #f7fbff;
  border-left: 22rpx solid transparent;
  border-right: 22rpx solid transparent;
  position: absolute;
  bottom: 0;
  left: 56rpx;
}
.eface-tips {
  .title {
    padding: 37rpx;
    text-align: center;
    position: relative;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    .close {
      position: absolute;
      top: 37rpx;
      left: 37rpx;
    }
  }
  .eface-content {
    padding: 30rpx;
    height: 800rpx;
    overflow-y: auto;
    .eface-scroll {
      height: 800rpx;
    }
    .eface-content-text {
      font-size: 28rpx;
      font-weight: 400;
      color: #333333;
      padding-bottom: 20rpx;
    }
  }
}
.submit-bar-btn {
  display: flex;
  align-items: center;
}
.back-image {
  position: absolute;
  top: -160rpx;
  left: 0;
  width: 100%;
  z-index: 1;
  .header-image {
    width: 100%;
    display: block;
  }
}
.add-receive-list {
  width: 100%;
  margin: 20rpx;
  background-color: #ffffff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  .add-receive-single {
    width: 33.33%;
    margin: 30rpx 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-right: 2rpx solid #e6e6e6;
    .add-receive-single-image {
      width: 34rpx;
      height: 34rpx;
    }
    .add-receive-single-text {
      padding-left: 12rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #0659ee;
    }
    .add-receive-mul-text {
      padding-left: 12rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #0659ee;
    }
  }
  .add-receive-mul {
    width: 33.33%;
    margin: 30rpx 0;
    display: flex;
    align-items: center;
    justify-content: center;
    .add-receive-mul-image {
      width: 34rpx;
      height: 34rpx;
    }
    .add-receive-mul-text {
      padding-left: 12rpx;
      font-size: 28rpx;
      font-weight: 500;
      color: #0659ee;
    }
  }
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 10;
  .recommand-sender {
    position: absolute;
    right: 20rpx;
    top: 150rpx;
    z-index: 60;
    border-radius: 16rpx;
    background: #ffffff;
    box-sizing: border-box;
    /* 蓝色/B60-主色、常规、链接、按钮 */
    border: 2rpx solid #006aff;
    /* 投影/中 */
    box-shadow: 0px 8rpx 24rpx 0px rgba(0, 10, 25, 0.12);
    padding: 24rpx;
    width: 630rpx;
    .recommand-sender-wrap {
      position: relative;
      .recommand-close-image {
        position: absolute;
        top: -25rpx;
        width: 95rpx;
        right: -25rpx;
        height: 53rpx;
      }
    }
    .recommand-tips {
      font-size: 24rpx;
      color: #999da3;
    }
    .recommand-sender-info {
      font-size: 28rpx;
      font-weight: 500;
      padding-top: 12rpx;
      color: #333333;
    }
    .recommand-sender-address {
      font-size: 26rpx;
      padding-top: 10rpx;
      color: #333333;
    }
  }
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
  width: 100%;
  /* margin: 0 auto 10px; */
  background-color: #fff;
  position: relative;
  padding-top: 80rpx;
  text-align: center;
  overflow: hidden;
}

.closePopup {
  position: absolute;
  right: 20rpx;
  top: 20rpx;
  font-size: 60rpx;
  padding: 0 25rpx;
  color: #ccc;
}

.authText {
  font-size: 36rpx;
  color: #333333;
  margin: 30rpx 0;
}

.authWxLogin {
  width: 630rpx;
  height: 88rpx;
  line-height: 88rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32rpx;
  background: #00bd64;
  color: #fff;
  margin: 50rpx auto 80rpx;
}

.wxIco {
  width: 45rpx;
  height: 45rpx;
  margin-right: 20rpx;
}

.send {
  margin: 20rpx 0;
}

.receive {
  margin: 6rpx 0;
}

.receive-bar {
  width: 710rpx;
  height: 88rpx;
  background: #fff;
  border-radius: 10rpx;
  margin: 6rpx auto;
  display: flex;
  align-items: center;
  box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1);
}

.receive-logo {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #ff8a00;
  margin: 0 30rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.count-tip {
  color: #333;
  font-size: 28rpx;
  line-height: 32rpx;
  flex-grow: 1;
}

.vertical-line-short {
  width: 1px;
  height: 60rpx;
  background: #d9d9d9;
}

.horizontal-line {
  width: 650rpx;
  height: 1px;
  background: #d9d9d9;
}

.address-book {
  width: 130rpx;
  color: #0659ee;
  font-size: 24rpx;
  line-height: 32rpx;
  display: flex;
  justify-content: center;
}

.add-receive {
  width: 240rpx;
  height: 60rpx;
  border-radius: 10rpx;
  color: #0659ee;
  border: 1px solid #0659ee;
  margin: 20rpx 255rpx 31rpx 255rpx;
  font-size: 26rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.intelligent-fill {
  background: #fff;
  width: 710rpx;
  /* height: 227rpx; */
  margin: 0 20rpx;
  border-radius: 10rpx;
  /* box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1); */
  border: 1rpx solid rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.intelligent-fill-top-space {
  margin-top: 50rpx;
}

.intelligent-fill .title {
  font-size: 26rpx;
  line-height: 32rpx;
  color: #666;
  margin: 27rpx 29rpx 26rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.intelligent-fill .title text {
  color: #999;
  font-size: 22rpx;
}

.intelligent-fill .address {
  width: 628rpx;
  height: 68rpx;
  margin-left: 30rpx;
  margin-top: 31rpx;
  font-size: 28rpx;
  line-height: 40rpx;
  color: #ccc;
  text-align: justify;
}

.intelligent-fill-explain {
  font-size: 24rpx;
  color: #999999;
  margin-top: 30rpx;
  margin-bottom: 300rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.space-empty {
  width: 100%;
  height: 190rpx;
  background: transparent;
}
.submit-bar {
  width: 690rpx;
  height: 130rpx;
  background: #fff;
  position: fixed;
  left: 0;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 0 8rpx 0 #e6e6e6;
  padding: 10rpx 32rpx 30rpx 32rpx;
  z-index: 2;
}

.submit-bar-config {
  font-size: 28rpx;
  color: #333333;
  display: flex;
  flex-grow: 1;
  align-items: center;
}

.submit-bar-config image {
  width: 66rpx;
  height: 66rpx;
}
.hobby-btn {
  min-width: 250rpx;
  height: 80rpx;
  background: #ffffff;
  border-radius: 10rpx;
  border: 2rpx solid #0659ee;
  color: #0659ee;
  font-size: 34rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 32rpx;
  border-radius: 44rpx;
  &.youhuiji {
    color: #1f2835;
    border: 2rpx solid #e0e1e3;
    width: 327rpx;
    border-radius: 44px;
  }
  &.disable {
    opacity: 0.5;
    background-color: #ffffff !important;
  }
}
.submit-bar .submit-btn,
.printConfig .submit-btn {
  min-width: 210rpx;
  height: 82rpx;
  background: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 34rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 44rpx;
  &.youhuiji {
    width: 327rpx;
    border-radius: 44px;
  }
}

.submit-bar .disable {
  background-color: #cce1ff;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}
.print-setting {
  background-color: #f3f3f3;
  .PrinterTotol {
    width: 100%;
    background-color: #fff;
    .cancel {
      padding: 30rpx 0 50rpx;
    }
    &.close-btn {
      margin-top: 20rpx;
    }
  }
  .Printer-total-text {
    display: block;
    border-bottom: 1rpx solid #d9d9d9;
    padding: 30rpx 0;
    text-align: center;
    font-size: 30rpx;
    .courier-tips {
      font-size: 24rpx;
      color: #999;
    }
  }
  .PrinterTotol > text {
    display: block;
    border-bottom: 1rpx solid #d9d9d9;
    padding: 30rpx 0;
    text-align: center;
    font-size: 30rpx;
    .courier-tips {
      font-size: 24rpx;
      color: #999;
    }
  }

  .PrinterTotol > text:active {
    opacity: 0.7;
  }

  .PrinterTotol > text:last-child {
    border-bottom: 0px;
  }
}

.explain-popup-root {
  border-radius: 10rpx;
}

.explain-popup {
  width: 540rpx;
  height: 707.8rpx;
  display: flex;
  flex-direction: column;
}

.explain-popup .title {
  font-size: 32rpx;
  line-height: 32rpx;
  color: #333;
  margin-top: 39rpx;
  margin-bottom: 63rpx;
  margin-left: 127rpx;
  margin-right: 127rpx;
}

.explain-popup .close {
  position: absolute;
  right: 26rpx;
  top: 24rpx;
}

.explain-popup .explain-info {
  font-size: 28rpx;
  line-height: 32rpx;
  color: #333;
  display: flex;
  flex-direction: row;
}

.explain-popup .explain-info .label {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #0659ee;
  margin-left: 40rpx;
  margin-right: 20rpx;
  color: #fff;
  font-size: 22rpx;
  display: flex;
  justify-content: center;
  align-items: center;
}

.explain-popup .explain-info .text {
  width: 389rpx;
  text-align: justify;
}

.explain-popup .address-explain {
  width: 448rpx;
  height: 168rpx;
  margin: 30rpx 40rpx;
}

.goods-type-popup {
  width: 100%;
  height: 619rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.goods-type-popup .title {
  margin-top: 39rpx;
  margin-bottom: 59rpx;
  color: #666;
  font-size: 32rpx;
  line-height: 40rpx;
}

.goods-type-popup .goods-type-list {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
}

.goods-type-popup .goods-type-list .goods-type-item {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  margin: 0 15rpx 28rpx 15rpx;
  border: 1px solid #999;
  border-radius: 10rpx;
  font-size: 28rpx;
  color: #999;
}

.goods-type-popup .goods-type-list .goods-type-item-selected {
  width: 210rpx;
  height: 66rpx;
  line-height: 66rpx;
  text-align: center;
  border-radius: 10rpx;
  font-size: 28rpx;
  margin: 0 15rpx 28rpx 15rpx;
  border: 1px solid #0659ee;
  background: #d8eafe;
  color: #0659ee;
}

.goods-type-popup .other-goods-type {
  width: 690rpx;
  height: 160rpx;
  border: 1px solid #999;
  border-radius: 10rpx;
}

.goods-type-popup .other-goods-type textarea {
  width: 630rpx;
  height: 100rpx;
  margin-top: 30rpx;
  margin-left: 30rpx;
  font-size: 28rpx;
  color: #333;
}

.goods-type-popup .other-goods-type .other-goods-type-place-holder {
  color: #ccc;
  font-size: 28rpx;
}

.goods-type-popup .confirm {
  width: 690rpx;
  height: 80rpx;
  margin-top: 30rpx;
  background: #0659ee;
  border-radius: 10rpx;
  line-height: 80rpx;
  text-align: center;
  color: #fff;
}

.mb100 {
  margin-bottom: 100rpx;
}

.copy-dialog-popup .title {
  color: #fff;
  background: #0659ee;
  padding: 20rpx;
  font-size: 32rpx;
  text-align: center;
}

.copy-dialog-popup {
  width: 540rpx;
}

.copy-dialog-body {
  font-size: 30rpx;
  padding: 40rpx 40rpx 50rpx;
}

.copy-dialog-body view:not(:last-child) {
  margin-bottom: 10rpx;
}

.copy-dialog-foot {
  display: flex;
  align-items: center;
}

.copy-dialog-foot view {
  width: 50%;
  text-align: center;
  padding: 30rpx 0;
  border-top: 2rpx solid #d2d3d5;
}

.copy-dialog-foot .no-use {
  border-right: 2rpx solid #d2d3d5;
  font-size: 34rpx;
}

.copy-dialog-foot .use {
  font-size: 34rpx;
  color: #0659ee;
}

.errorcolor {
  color: #ff8a00;
}
.courierConfig {
  background: #f3f3f3;
  position: relative;
  .bottom-print-btn-box {
    padding: 24rpx 30rpx 50rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    .print-pre-button {
      height: 80rpx;
      width: 330rpx;
      font-size: 34rpx;
      border-radius: 8rpx;
      color: #0659ee;
      border: 1rpx solid #0659ee;
    }
    .print-button {
      height: 80rpx;
      width: 330rpx;
      border-radius: 8rpx;
      font-size: 34rpx;
    }
  }
  .print-box {
    padding-bottom: 20rpx;

    .private-info {
      .private-info-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        background-color: #f7fbff;
        padding: 20rpx 10rpx 20rpx 30rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .private-info-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
      .private-info-title {
        padding: 30rpx 30rpx 30rpx 30rpx;
        background-color: #ffffff;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
        position: relative;
      }
    }
    .print-column {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx 30rpx;
      background-color: #ffffff;
      border-bottom: 1rpx solid #e6e6e6;
      min-height: 60rpx;
      .print-column-left {
        display: flex;
        align-items: center;
        .print-image {
          width: 70rpx;
          height: 70rpx;
          padding-right: 20rpx;
        }
        .print-name {
          font-size: 28rpx;
          color: #333333;
        }
      }
      .print-column-right {
        display: flex;
        align-items: center;
        font-size: 28rpx;
        font-weight: 500;
        color: #333333;
      }
    }
  }
  .bottom-btn-box {
    padding: 24rpx 30rpx 50rpx 30rpx;
    position: absolute;
    bottom: 0;
    left: 0;
    width: calc(100% - 60rpx);
    background-color: #ffffff;
    .next-button {
      height: 80rpx;
      line-height: 75rpx;
    }
    .bottom-button {
      border-radius: 8rpx;
      height: 80rpx;
      font-size: 34rpx;
    }
  }
  .courier-box {
    padding-bottom: 176rpx;
    .courier-list {
      .increment-info {
        .increment-info-column {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #f7fbff;
          padding: 20rpx 30rpx;
          border-bottom: 1px solid #e6e6e6;
          height: 70rpx;
          .increment-info-column-left {
            font-size: 28rpx;
            font-weight: 400;
            color: #333333;
          }
        }
        .increment-info-title {
          padding: 10rpx 30rpx 30rpx 30rpx;
          background-color: #ffffff;
          font-size: 28rpx;
          font-weight: 500;
          color: #333333;
          position: relative;
        }
      }
      .courier-column {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20rpx 30rpx;
        background-color: #ffffff;
        .courier-column-left {
          display: flex;
          align-items: center;
          .courier-iamge {
            width: 64rpx;
            height: 64rpx;
          }
          .courier-info {
            padding-left: 20rpx;
            .courier-name {
              display: flex;
              align-items: center;
              .eface-name {
                font-size: 28rpx;
                font-weight: 500;
                color: #333333;
              }

              .share-image {
                width: 30rpx;
                height: 30rpx;
              }
            }
            .courier-id {
              font-size: 26rpx;
              padding-top: 8rpx;
              font-weight: 400;
              color: #999999;
            }
            .eface-money {
              font-size: 26rpx;
              font-weight: 400;
              color: #999999;
            }
          }
        }
      }
    }
  }
  .courier-text {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    padding: 0 30rpx 10rpx 30rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    .help-image {
      width: 28rpx;
      height: 28rpx;
      padding-left: 10rpx;
    }
  }
  .title {
    font-size: 32rpx;
    color: #333;
    padding: 37rpx 30rpx;
    text-align: center;
    position: relative;
    background-color: #ffffff;
    .close {
      position: absolute;
      top: 30rpx;
      left: 30rpx;
    }
  }
}
.printConfig {
  background: #f3f3f3;
  position: relative;
}

.printConfig .title {
  font-size: 32rpx;
  color: #333;
  padding: 37rpx 30rpx;
  text-align: center;
  position: relative;
  .close {
    position: absolute;
    top: 30rpx;
    left: 30rpx;
  }
}

.printConfig .configlist {
  display: flex;
  justify-content: space-between;
  font-size: 28rpx;
  color: #333;
  border-bottom: 2rpx solid #d9d9d9;
  padding: 30rpx 0;
  margin-bottom: 100rpx;
}

.printConfig .configlist .printValue {
  display: flex;
  justify-content: space-between;
  color: #b2b2b2;
}

.printConfig .submit-btn {
  margin-top: 30rpx;
}

.printConfig .configlist .printValue .courierColor {
  color: #0659ee;
}

.wordWarp {
  word-wrap: break-word;
}

.template-name {
  font-size: 24rpx;
  color: #999;
  margin-top: 16rpx;
}
</style>
