<template>
  <view>
    <scroll-view scroll-y class="wrapper">
      <view class="order-type-col">
        <text class="label">退货包裹信息</text>
        <view class="bill-code-wrap">
          <view class="input-area">
            <view class="order-number" :class="billCode ? '' : 'placeholder'">{{
              billCode ? billCode : '输入原包裹订单/运单号，自动带入退货信息'
            }}</view>
            <image
              v-if="billCode"
              class="clear-icon"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/s3:cloudm:clouddrive:bd27a20c0e1149999bd2112b73c7e4da.png"
              @tap="clearSearch"
            />
            <!--            <input v-model="id" class="id-input" placeholder="填写原购物订单号或运单号，可快速识别退货" />-->
            <view class="search-btn" @tap="onCopyAndAnalysis"> <view>粘贴并识别</view></view>
          </view>
        </view>

        <view class="wallet-wrap">
          <view class="wallet-money"
            >优惠寄运费余额: <text :class="freightMoney > 10 ? '' : 'warning-text'">￥{{ freightMoney }}</text></view
          >
          <view class="go-recharge-btn" @tap.prevent.stop="goRecharge">去充值</view>
        </view>
      </view>
      <!-- 寄 -->
      <view class="send-wrap">
        <view class="send-area">
          <image src="https://fscdn.zto.com/fs21/M03/A8/99/CgRRhGL58Y-AeyZ9AAAH96hsSzQ333.png" class="send-icon" />
          <!--          <view v-if="!send" class="no-send-text" @tap="goEditAddress"-->
          <!--          >请填写上门取件地址<text class="important">*</text></view-->
          <!--          >-->
          <view class="has-send" @tap="toEditSendInfo">
            <view class="send-info">
              <view v-if="!send.name || !send.phone" class="no-send-text">填写上门取件地址</view>
              <view v-if="send.name && send.phone" class="send-name">{{ send.name }}</view>
              <view v-if="send.name && send.phone" class="send-mobile">{{ send.phone }}</view>
            </view>
            <view class="send-address" :class="send.province ? '' : 'no-send-text'">{{
              send.province ? send.province + send.city + send.district + send.address : '点击输入客户上门取退件地址'
            }}</view>
          </view>
          <image
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/rectangle.png"
            class="rectangle-icon"
          />
          <view class="address-book-btn" @tap="toSendAddressBook">地址簿</view>
        </view>
        <view class="">
          <view class="add-receive-single" @tap="handleCopyShow">
            <image
              class="add-receive-single-image"
              src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/copy.png"
            ></image>
            <text class="add-receive-single-text">智能识别寄件人信息</text>
          </view>
        </view>
      </view>
      <!-- 收 -->
      <view v-for="(item, index) in receive" :key="index" style="margin-bottom: 20rpx">
        <i-address-card
          ref="receiveRef"
          :key="index"
          class="receive"
          :logoText="!isReceiveOne ? '收' : index + 1"
          :address="item"
          :dataIndex="index"
          :downOrderType="downOrderType"
          :isReturn="true"
          @info="toEditReceiveInfo"
          @book="toReceiveAddressBook"
          @delete="deleteReceive"
          @remark="editRemark"
          @confirm="chooseGoodsInfo"
          @showGoods="goObjectInfo"
        ></i-address-card>
      </view>

      <view class="range-type-wrap">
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
      <view class="space-empty"></view>
    </scroll-view>
    <!-- 底部固定提交栏 -->
    <view class="submit-bar">
      <view class="submit-bar-btn">
        <view class="activity-detail" @tap="goActivityIntro">活动介绍</view>
        <view v-if="canSubmit" class="submit-btn youhuiji" @tap="saveOrder(true)">下单</view>
        <view v-else class="disable submit-btn youhuiji">下单</view>
      </view>
    </view>
    <!-- 底部固定提交栏 -->

    <!-- 粘贴板地址解析弹窗 -->
    <van-popup
      :show="copyDialogVisible"
      custom-class="explain-popup-root"
      @close="handleCopyDialog"
      @touchmove.native.stop.prevent="catchtouchmove"
    >
      <view class="copy-dialog-popup">
        <view class="title">粘贴板的地址是否作为寄件地址</view>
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
                (copyData.handle.address && (copyData.handle.address.length < 4 || copyData.handle.address.length > 50))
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
    <zto-time-picker
      v-if="timePickerVisible"
      :list="timeList"
      :default="defaultTime"
      @timeSelect="timeSelect"
      @close="closeTimePicker"
    ></zto-time-picker>
    <freight-balance-popup
      ref="freightPop"
      order-type="returnOrder"
      @close="onCloseFreightPup"
      @recharge="onRecharge"
    ></freight-balance-popup>
    <zto-toast ref="ztoToast"></zto-toast>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { mapMutations } from 'vuex'
import printPop from '@/components/print-pop/print-pop.vue'
import yayunAlert from '@/components/yayunAlert/yayunAlert.vue'
import iIcon from '@/components/icon/index.vue'
import iAddressCard from '../components/addressCard/index'
import vanPopup from '@/components/popup/index.vue'
import { getDefaultSendAddress, wxGetUserInfo, login } from '@/utils/service'
import { selectOrderInfoV2 } from '@/api/print/print'
import { batchAnalysisAddressEnhancedApi } from '@/api/address'
import {
  isBlank,
  isMobile,
  isMobileOrTelAndVirtualTel,
  validateAddress,
  parseAddAddress,
  changeTel
} from '@/utils/util'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { canSupportTwoHourOrderApi, getDiscountBillActivityApi } from '@/api/billActivity/activityApi'
import { walletRegisterQueryApi } from '@/api/buySheet/buySheet'
import ZtoTimePicker from '@/components/zto-time-picker/zto-time-picker.vue'
import freightBalancePopup from '../components/freightBalancePopup'
import {
  proxyCustomerCreateOrderAndTakeBillApi,
  queryRecInfoByBillCodeOrOrderIdApi
} from '@/api/returnOrder/returnOrder'

const app = getApp()
const DAILY_ENUMS = {
  TODAY: 1, // 今天
  TOMORROW: 2 // 定时取
}
export default {
  components: {
    ZtoTimePicker,
    PrivacyPop,
    iIcon,
    iAddressCard,
    vanPopup,
    yayunAlert,
    printPop,
    freightBalancePopup
  },
  mixins: [safeStateMixin],
  data() {
    return {
      billCode: '',
      options: {},
      from: '',
      newOrderObj: null,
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
      downOrderType: 1,
      schedulePickUpTimeRangeType: 1,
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
      freightMoney: 0,
      forwardPlatformId: '',
      forwardWeight: '',
      forwardShopId: '',
      forwardBillCode: '',
      forwardPlatformOrderId: ''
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
  mounted() {
    this.refreshOnLoad()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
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
    goActivityIntro() {
      uni.navigateTo({
        url: '/pagesActivity/returnOrderIntro/index'
      })
    },
    getOrderDetail() {
      queryRecInfoByBillCodeOrOrderIdApi({
        keyword: this.billCode
      }).then(res => {
        if (res.status) {
          const { recMan, recPhone, recAddress, recMobile } = res.result
          const phone = recPhone || recMobile
          if (
            (recMan && recMan.includes('*')) ||
            (phone && phone.includes('*')) ||
            (recAddress && recAddress.includes('*'))
          ) {
            uni.showModal({
              title: '',
              content: '已为您带入原订单地址及商品信息，部分信息因平台加密限制，请核对是否正确并调整',
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
          } else {
            this.$refs.ztoToast.open('已为您对调带入原订单的收寄件人及商品信息，请核对是否正确')
          }
          this.isSearch = true
          this.send = {
            name: recMan,
            phone,
            province: res.result.recProvince,
            city: res.result.recCity,
            district: res.result.recCounty,
            address: res.result.recAddress
          }
          if (res.result.goodInfos && res.result.goodInfos.length > 0) {
            this.receive[0].goodsType = res.result.goodInfos[0].title
            this.receive[0].packageCount = res.result.goodInfos[0].num
            this.receive[0].weight = res.result.weight || 0
            this.receive[0].picUrl = res.result.goodInfos[0].picPath
          }
          this.receive[0].remark = res.result.remark
          this.forwardPlatformId = res.result.platformId
          this.forwardWeight = res.result.weight
          this.forwardShopId = res.result.shopId
          this.forwardBillCode = res.result.billCode
          this.forwardPlatformOrderId = res.result.platformOrderId
          this.canSubmit = this.validateOrderInfo()
          this.getSenderInfo(this.send)
        } else {
          this.$refs.ztoToast.open(res.message)
        }
      })
    },
    onCopyAndAnalysis() {
      uni.getClipboardData({
        success: copyText => {
          console.log('copyText', copyText)
          if (!copyText.data) {
            uni.showToast({
              title: '没有需要解析的内容，请前去复制内容',
              icon: 'none',
              mask: true
            })
            return
          }
          this.billCode = copyText.data
          this.getOrderDetail()
        },
        fail: err => {
          console.log(err)
        }
      })
    },
    clearSearch() {
      this.billCode = ''
      this.forwardPlatformId = ''
      this.forwardWeight = ''
      this.forwardShopId = ''
      this.forwardBillCode = ''
      this.forwardPlatformOrderId = ''
    },
    getReceiverInfo(item) {
      console.log(item)
      this.$nextTick(() => {
        this.receive = [
          {
            ...this.receive[0],
            ...item
          }
        ]
        this.$forceUpdate()
      })
    },
    async refreshOnLoad() {
      if (!app.globalData.store.getters.mobile) {
        return
      }
      await this.getDiscountBillActivity()
      this.getWalletRegisterQuery()
      console.log('options===>', this.options)
      if (this.options.info) {
        // 打印详情页面点击再寄一单进入该页面
        const info = JSON.parse(this.options.info) // 订单唯一标识符

        const id = info.id // 订单所在店铺的唯一标识符

        const shopId = info.shopId
        this.getOrderInfo(id, shopId)
      } else {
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
      }
    },
    getWalletRegisterQuery() {
      walletRegisterQueryApi({}).then(res => {
        if (res.status) {
          this.$nextTick(() => {
            this.freightMoney = res.result[0]?.freightMoney || 0
            console.log('walletRegisterQueryApi', this.freightMoney)
            this.$forceUpdate()
          })
        }
      })
    },
    goRecharge() {
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index'
      })
    },
    onCloseFreightPup() {},
    onRecharge() {
      this.$refs.freightPop.close()
      uni.navigateTo({
        url: '/pagesActivity/freightRecharge/index?needBack=true'
      })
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
        this.canSupportTwoHourOrder()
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
    /**
     * 生命周期函数--监听页面显示
     */
    onShowClone() {
      // if (!app.globalData.store.getters.mobile) {
      //   return
      // }
      console.log('onShowClone===>')
      this.state = this.$store.getters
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
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=13&address=${encodeURIComponent(JSON.stringify(this.send))}`
      })
    },

    /**
     * 跳转到寄件人地址簿页面
     */
    async toSendAddressBook() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }

      uni.navigateTo({
        url: '/pagesActivity/receiveAddressBook/receiveAddressBook?mode=13'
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
        url: `/pagesActivity/newAddress/newAddress?mode=1&index=copy&address=${encodeURIComponent(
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
        this.send = this.copyData.handle
        this.canSubmit = true
        this.closeCopyDialog()
      }
    },

    /**
     * 删除当前收件人
     */
    deleteReceive(e) {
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
     * 绑定用户输入的备注
     */
    editRemark(e) {
      // const remark = `receive[${e.index}].remark`
      this.receive[e.index].remark = e.detail.value
    },

    /**
     * 选择物品信息
     */
    chooseGoodsInfo(e) {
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
        // rec[index].daishouMoney = e.detail.daishouMoney
        // rec[index].baojiaMoney = e.detail.baojiaMoney
        // rec[index].daofuMoney = e.detail.daofuMoney
        // rec[index].packageCartonId = e.detail.packageCartonId
        // rec[index].packageCartonTxt = e.detail.packageCartonTxt
        // let remark = rec[index].remark || ''
        // const pinStr = '(纸箱+泡沫箱)'
        // if (remark.indexOf(pinStr) !== -1) {
        //   const jieStr = this.removeBeforeSubstring(remark, pinStr)
        //   if (e.detail.packageCartonId) {
        //     remark = `${e.detail.packageCartonTxt} ${jieStr}`
        //   } else {
        //     remark = jieStr
        //   }
        // } else if (e.detail.packageCartonId) {
        //   remark = `${e.detail.packageCartonTxt} ${remark}`
        // }
        // rec[index].remark = remark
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

    // 保存订单
    async saveOrder(validateForwardInfo = true) {
      const loginResult = await this.$handleUserLogin()
      if (!loginResult) return
      const reg = /^(\d{11})([-*])(\d{4})$|^[1][3-9]\d{9}$|^([6|9])\d{7}$|^[0][9]\d{8}$|^[6]([8|6])\d{5}$|^((\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})|([0]\d{2,3})(-|\*?)(\d{7,8})(-|\*)(\d{1,4})|(\d{7,8})(-|\*)(\d{1,4}))$|^(0\d{2,3})?(-?)400\d{7}$|^(0\d{2,3})?(-?)800\d{7}$/
      if (!reg.test(this.send.phone)) {
        uni.showToast({
          title: '请填写正确格式的联系方式',
          icon: 'none',
          mask: true
        })
        return
      }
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

      const recInfoList = this.receive.map(item => {
        return {
          receiver: {
            address: item.address,
            city: item.city,
            company: '',
            district: item.district,
            name: item.name,
            phone: changeTel(item.phone),
            province: item.province
          },
          goodsList: [
            {
              name: item.goodsType,
              num: item.packageCount,
              detail: '',
              picUrl: item.picUrl
            }
          ],
          count: 1,
          remark: item.remark,
          weight: item.weight
        }
      })
      this.from = ''
      this.newOrderObj = null
      uni.showLoading({
        title: '保存订单',
        mask: true
      })
      // 发起新增订单请求
      const res = await proxyCustomerCreateOrderAndTakeBillApi({
        sender: this.send,
        receive: recInfoList[0],
        downOrderType: this.downOrderType,
        schedulePickUpTimeRangeType: this.schedulePickUpTimeRangeType,
        pickupOptionDateType: this.pickupOptionDateType,
        validateForwardInfo,
        forwardPlatformId: this.forwardPlatformId,
        forwardWeight: this.forwardWeight || null,
        forwardShopId: this.forwardShopId,
        forwardBillCode: this.forwardBillCode,
        forwardPlatformOrderId: this.forwardPlatformOrderId
      }) // 标识已经收、寄件信息已经下过单了

      this.setData({
        orderDataIsUse: true
      })
      if (res.status) {
        uni.showToast({
          title: '订单保存成功',
          icon: 'none',
          mask: true
        })
        this.getWalletRegisterQuery()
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
                  this.$emit('changeTab')
                }
              }
            })
          }
        )
      } else {
        uni.hideLoading({ noConflict: true })
        if (res.statusCode === 802 || res.statusCode === '802') {
          uni.showModal({
            title: '“优惠寄运费”余额不足',
            content: `钱包“优惠寄运费”余额充足才可打单发货\r\n当前余额￥${this.freightMoney}`,
            cancelText: '取消',
            confirmText: '去充值',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success: res => {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pagesActivity/freightRecharge/index'
                })
              } else if (res.cancel) {
              }
            }
          })
          return
        }

        if (res.statusCode === 901 || res.statusCode === '901') {
          uni.showModal({
            title: '提示',
            content: '检测到有重复订单，是否继续下单?',
            cancelText: '取消',
            confirmText: '确定',
            cancelColor: '#999DA3',
            confirmColor: '#006AFF',
            success: res => {
              if (res.confirm) {
                this.saveOrder(false)
              } else if (res.cancel) {
                console.log(res)
              }
            }
          })
          return
        }
        this.$refs.ztoToast.open(res.message)
      }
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
          this.onShowClone({})
        })
        this.closeAuthPopup()
      })
    },

    // 关闭授权弹窗
    closeAuthPopup() {
      this.setData({
        authVisible: false
      })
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
        this.receive[0].name = res.result.senderName
        this.receive[0].phone = res.result.senderPhone || res.result.senderMobilePhone
        this.receive[0].province = res.result.senderProvince
        this.receive[0].city = res.result.senderCity
        this.receive[0].district = res.result.senderCountry
        this.receive[0].address = res.result.senderAddr
        // this.setData({
        //   send: {
        //     id: res.result.id,
        //     name: res.result.senderName,
        //     phone: res.result.senderPhone || res.result.senderMobilePhone,
        //     province: res.result.senderProvince,
        //     city: res.result.senderCity,
        //     district: res.result.senderCountry,
        //     address: res.result.senderAddr,
        //     isDefault: res.result.isDefault === '1'
        //   }
        // })
        // this.canSupportTwoHourOrder()
      }
    },

    /**
     * 跳转到编辑收件人信息页面
     */
    async toEditReceiveInfo(e) {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }
      const index = e.index
      uni.navigateTo({
        url: `/pagesActivity/newAddress/newAddress?mode=14&index=${index}&address=${encodeURIComponent(
          JSON.stringify(this.receive[index])
        )}`
      })
    },

    /**
     * 跳转到收件人地址簿页面
     */
    async toReceiveAddressBook() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) {
        return
      }

      uni.navigateTo({
        url: `/pagesActivity/sendAddressBook/sendAddressBook?mode=14&address=${encodeURIComponent(
          JSON.stringify(this.send)
        )}`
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
        }&address=${encodeURIComponent(JSON.stringify(this.receive[index]))}&orderType=returnOrder`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.send-wrap {
  margin: 20rpx;
  border-radius: 16rpx;
  background: #ffffff;
  width: 654rpx;
  padding: 0 28rpx;
  .send-area {
    padding: 36rpx 0;
    display: flex;
    align-items: center;
    width: 100%;
    .send-icon {
      width: 46rpx;
      height: 46rpx;
    }
    .has-send {
      padding-left: 24rpx;
      padding-right: 20rpx;
      flex: 1;
      .no-send-text {
        font-size: 28rpx;
        font-weight: 500;
        color: #999da3;
        flex: 1;
      }
      .send-address {
        font-size: 24rpx;
        padding-top: 6rpx;
        color: #333333;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        word-break: break-all;
        max-width: 450rpx;
        &.no-send-text {
          font-size: 24rpx;
          font-weight: normal;
          color: #999da3;
        }
      }
      .send-info {
        display: flex;
        align-items: center;
        .send-name {
          font-size: 28rpx;
          font-weight: 500;
          color: #000000;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 260rpx;
        }
        .send-mobile {
          font-size: 28rpx;
          font-weight: 500;
          padding-left: 10rpx;
          color: #000000;
        }
      }
    }

    .rectangle-icon {
      width: 2rpx;
      height: 28rpx;
    }
    .address-book-btn {
      font-size: 24rpx;
      padding-left: 24rpx;
      color: #999999;
      padding-top: 20rpx;
      padding-bottom: 20rpx;
    }
  }
}
.input-wrap {
  border-radius: 24rpx;
  background: #ffffff;

  .input-area {
    padding: 32rpx 37rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    .order-number {
      font-size: 28rpx;
      font-weight: 500;
      color: #00162e;
      flex: 1;
      &.placeholder {
        font-size: 28rpx;
        font-weight: normal;
        color: #b3bac1;
      }
    }
    .id-input {
      flex: 1;
      font-size: 24rpx;
    }
    .clear-icon {
      width: 32rpx;
      height: 32rpx;
    }
    .search-btn {
      font-size: 24px;
      font-weight: 500;
      color: #006aff;
      padding-left: 12rpx;
      display: flex;
      align-items: center;
      .scan-icon {
        width: 44rpx;
        height: 44rpx;
        padding-right: 12rpx;
      }
    }
  }
}
.position-relative {
  position: relative;
}
.range-type-wrap {
  padding: 30rpx;
  border-radius: 20rpx;
  background: #ffffff;
  margin-top: 20rpx;
  margin: auto;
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
  width: 654rpx;
  margin: 20rpx;
  padding: 30rpx 28rpx 24rpx 28rpx;
  border-radius: 16rpx;
  background: linear-gradient(180deg, #daebff 0%, #ffffff 35%);
  border-image: linear-gradient(180deg, #ffffff 0%, #b0d1ff 100%) 1;
  backdrop-filter: blur(500rpx);
  position: relative;
  .label {
    font-weight: 500;
    color: #000;
    font-size: 28rpx;
  }
  .bill-code-wrap {
    padding-top: 17rpx;
    padding-bottom: 24rpx;
    .input-area {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 28rpx 14rpx;
      border-radius: 8rpx;
      background: #f2f3f5;
      .order-number {
        font-size: 32rpx;
        font-weight: 600;
        color: #00162e;
        flex: 1;
        &.placeholder {
          font-size: 24rpx;
          font-weight: normal;
          color: #b3bac1;
        }
      }
      .id-input {
        flex: 1;
        font-size: 24rpx;
      }
      .clear-icon {
        width: 32rpx;
        height: 32rpx;
      }
      .search-btn {
        font-size: 24rpx;
        font-weight: 500;
        color: #006aff;
        padding-left: 20rpx;
        display: flex;
        align-items: center;
        .scan-icon {
          width: 44rpx;
          height: 44rpx;
          padding-right: 12rpx;
        }
      }
    }
  }

  .operation-model {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .wallet-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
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
  width: 100%;
  justify-content: space-between;
  .activity-detail {
    font-size: 32rpx;
    font-weight: 500;
    color: #006aff;
    border-radius: 44rpx;
    padding: 20rpx 40rpx;
    border: 2rpx solid #006aff;
  }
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
.add-receive-single {
  padding: 28rpx 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top: 1rpx solid #e6e6e6;
  .add-receive-single-image {
    width: 30rpx;
    height: 30rpx;
  }
  .add-receive-single-text {
    padding-left: 12rpx;
    font-size: 24rpx;
    font-weight: 500;
    color: #006aff;
  }
  .add-receive-mul-text {
    padding-left: 12rpx;
    font-size: 28rpx;
    font-weight: 500;
    color: #0659ee;
  }
}

.wrapper {
  position: relative;
  z-index: 1;
  height: calc(100vh - 260rpx);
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
  margin: 0;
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
  height: 90rpx;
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
  padding: 21rpx 0;
  background: #0659ee;
  color: #fff;
  font-size: 34rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 44rpx;
  &.youhuiji {
    width: 454rpx;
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
