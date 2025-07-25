<template>
  <view>
    <search-time-filter
      id="searchTimeFilter"
      ref="searchTimeFilter"
      v-model="filterObj"
      @timeRange="timeRangeEvent"
      @handleSearch="searchEvent"
      @input="changeSearch"
    ></search-time-filter>
    <print
      id="printing"
      ref="printing"
      :supplierItem="supplierItem"
      :print="printFlag"
      :hobbyMaskShow="hobbyMaskShow"
      :showSubmitCourier="showSubmitCourier"
      :isLogin="isLogin"
      @more="moreEvent"
      @empty="emptyEvent"
      @printer="printerEvent"
      @hasBillPrint="hasBillPrintEvent"
      @refreshLogin="onShowLoad"
      @detail="detailEvent"
      @refresh="refreshEvent"
      @face="faceEvent"
      @showNoBillCodeModifyTime="showNoBillCodeModifyTime"
      @openEface="openEfaceEvent"
      @sureOrder="sureOrder"
    ></print>
    <!-- 更多操作 -->
    <moreOperations
      id="moreOperations"
      ref="moreOperations"
      :hasChecked="hasChecked"
      :supplierItem="supplierItem"
      @refresh="refreshEvent"
      @setRefreshFlag="setRefreshFlag"
      @print="sendPrint"
    ></moreOperations>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :is-courier="isCourier"
      :isSafeArea="false"
      @close="closePrintPop"
      @refresh="refreshEvent"
      @show-empty-dialog="showEmptyDialog"
      @refreshIncrement="refreshIncrement"
    ></print-pop>
    <!-- 数据为空时 -->
    <empty v-if="!isLogin" :is-empty="isEmpty"></empty>
    <privacy-pop></privacy-pop>
    <zto-handler-dialog ref="handlerDialog" title="您还没有可使用的电子面单账号， 请先绑定" :btnInfo="btnInfo">
    </zto-handler-dialog>
    <zto-protocol-confirm ref="ztoProtocolConfirm" :pre="pageName"></zto-protocol-confirm>
    <zto-reset-time-picker
      v-if="timePickerVisible"
      :pro="modifySource"
      :order-info="orderInfo"
      @close="closeTimePicker"
      @refresh="refreshEvent"
      @confirmModify="confirmModify"
    ></zto-reset-time-picker>
  </view>

  <!--
布局说明：
1、searchTime：搜索组件
2、订单列表组件。
3、更多操作组件。（订单中的"..."被点击时显示）
 -->
</template>

<script>
import dayjs from 'dayjs'
import searchTimeFilter from '@/components/searchTimeFilter/searchTimeFilter'
import empty from '@/components/empty/empty'
import print from '../components/print/print'
import moreOperations from '@/components/moreOperations/moreOperations'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { getPriceApi, getUserHobby } from '@/utils/service'
import { event, showTip } from '@/utils/util'
import printPop from '@/components/print-pop/print-pop'
import { eaccountBindGuideApi } from '@/api/optimize/optimize'
import { getPropertiesFromApollo } from '@/api/userInfo'
import {
  pageQueryStraightChainReconciliationApi,
  getAppointOrderOutPickUpStatusApi
} from '@/api/billActivity/activityApi'
import { accAdd } from '@/utils/math'

const today = new Date()
const app = getApp()
export default {
  components: {
    PrivacyPop,
    searchTimeFilter,
    empty,
    print,
    moreOperations,
    printPop
  },
  // 生命周期函数--监听页面加载
  data() {
    return {
      orderInfo: {},
      timePickerVisible: false,
      pageName: 'printing',
      isCourier: false,
      selectIncrement: null,
      printPopVisible: false,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      isEmpty: true,

      // 列表数据为空时显示提示信息
      printFlag: true,

      timeRange: {},
      showSubmitCourier: '1',

      // 0：提交给快递员，1：直接打印，2：提交给供货商
      refreshFlag: true,

      isLogin: false,

      // 选择的供货商信息
      supplierItem: null,

      hobbyMaskShow: '',
      value: '',
      recMobile: '', // 收件人手机号
      recPhone: '', // 收件人固话,
      hasChecked: [],
      filterObj: {
        isFocus: false,
        search: '',
        activeIndex: 1,
        selectH: 0,
        btnText: '近31天',
        dateType: 'last_month',
        preDateType: 'last_month',
        range: [
          dayjs(today)
            .add(-30, 'day')
            .format('YYYY-MM-DD'),
          dayjs(today).format('YYYY-MM-DD')
        ]
      },
      btnInfo: {},
      modifySource: ''
    }
  },
  async onLoad(options) {
    event.on('REFRESH-PRINTING', this.setRefreshFlag) // 获得组件
    event.on('RESETFILTER', this.resetFilter) // 清空删选

    // console.log('printing-onLoad-------'); // 获取组件。组件间的通信是： 源组件event -> js -> 目标组件（函数）
    this.moreOperations = this.$refs.moreOperations
    this.printing = this.$refs.printing
    this.searchTime = this.$refs.searchTimeFilter
    // console.log(app.globalData.store.getters.userInfo);
    this.setData({
      isLogin: !app.globalData.store.getters.mobile,
      hobbyMaskShow: uni.getStorageSync('hobby')
    })
    const loginRes = await this.$handleUserLogin(false)
    this.isLogin = !loginRes
    if (!loginRes) {
      return
    }
    this.pageQueryStraightChainReconciliation()
    // this.printing.onPullDownRefreshEvent()
    uni.setStorageSync('choicePhoneList', [])
  },
  onShow() {
    // this.selectIncrement = []
    this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    console.log('onShow this.selectIncrement======', this.selectIncrement)
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    // if (currPage.data.supplierItem == undefined || currPage.data.supplierItem == '') {
    // } else {
    //   this.supplierItem = currPage.data.supplierItem
    // }
    this.supplierItem = uni.getStorageSync('selectedSupplier') || null
    if (currPage.data.refreshFlag == undefined || currPage.data.refreshFlag == '') {
    } else {
      this.refreshFlag = currPage.data.refreshFlag
    }

    this.getOpenPrivacyService()
    this.onShowLoad()
  },
  onReady() {
    this.refreshFlag = false
    // 暂时屏蔽
    this.searchTime.timeChuan({
      date: this.filterObj.range
    })
    // this.searchTime.searchBlock({
    //   curr: 3
    // })
    this.setData({
      isLogin: !app.globalData.store.getters.mobile
    })
    uni.removeStorageSync('newOrder')
  },
  onUnload() {
    app.globalData.isPrintOk = false
  },
  onHide() {
    app.globalData.isPrintOk = false
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    if (!app.globalData.store.getters.mobile) {
      return
    }
    this.printing.getDiscountBillActivity()
    this.printing.onPullDownRefreshEvent()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.printing.onReachBottomEvent()
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(ops) {
    let url = ''

    if (ops.from === 'button') {
      const billCode = ops.target.dataset.text // 来自页面内转发按钮

      // console.log('ops.target', ops.target);
      url = `/pages/index/index?billCode=${billCode}`
    }

    return {
      title: `运单号：${billCode}`,
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
      success(res) {
        // console.log('res', res);
      }
    }
  },
  methods: {
    closeTimePicker() {
      this.timePickerVisible = false
    },
    async sureOrder(item) {
      const des = await getPriceApi({
        receiveProvince: item.receiver && item.receiver.recProvince,
        receiveCity: item.receiver && item.receiver.recCity,
        receiveDistrict: item.receiver && item.receiver.recCounty,
        sendProvince: item.sender && item.sender.sendProvince,
        sendCity: item.sender && item.sender.sendCity,
        sendDistrict: item.sender && item.sender.sendCounty,
        platformId: 'LocalStore',
        pickupType: item.schedulePickUpTimeRangeType === 1 ? 1 : 2
      })
      if (des && des.status && des.result) {
        const totalFeeCur = des.result.totalFee || 0
        const freightBalance = des.result.freightBalance || 0
        if (totalFeeCur > freightBalance) {
          uni.showModal({
            title: '“优惠寄运费”余额不足',
            content: `钱包“优惠寄运费”余额充足才可打单发货\r\n当前余额￥${freightBalance}`,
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
      } else {
        // uni.showToast({
        //   title: '获取价格信息失败',
        //   icon: 'none',
        //   mask: true
        // })
        // return
        throw new Error('获取价格信息失败')
      }
      this.modifySource = ''
      this.orderInfo = item
      this.timePickerVisible = true
    },
    showEmptyDialog() {
      this.printPopVisible = false
      this.$refs.handlerDialog.open()
    },
    refreshIncrement() {
      this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    changeSearch(e) {
      // console.log('-----changeSearch:', e)
      this.filterObj = {
        ...this.filterObj,
        ...e
      }
      this.$nextTick(() => {
        this.filterObj = JSON.parse(JSON.stringify(this.filterObj))
      })
    },
    hasBillPrintEvent() {
      this.moreOperations.onRepeat({
        repeat: true
      })
    },
    sendPrint(e) {
      console.log('sendPrint:', e)
      const isInclude = e?.data?.some(item => item.downOrderType === 1)
      if (!isInclude && !e.isCourier && !e?.data[0].billCode && !this.btnInfo?.hasElectronicAccountFlag) {
        this.$refs.handlerDialog.open()
        return
      }
      if (e.isCourier) {
        this.btnList = [
          {
            name: '确认',
            event: 'courier',
            active: true
          }
        ]
      } else if (e.isGetMail) {
        this.btnList = [
          {
            name: '立即取号',
            event: 'print',
            active: true
          }
        ]
      } else {
        this.btnList = [
          {
            name: '立即打印',
            event: 'print',
            active: true
          }
        ]
      }
      this.printData = e.data
      this.isGetMail = e.isGetMail || false
      this.isBatchPrint = e.isBatchPrint || false
      this.isRepeat = e.isRepeat || false
      this.isCourier = e.isCourier || false
      if (this.isBatchPrint) {
        this.selectIncrement = []
      }
      console.log('this.selectIncrement===', this.selectIncrement)
      // this.printing.handleSurePrintOrder(e)
      // 处理中通优惠寄超时逻辑
      this.handlePickupTimeOutType(e)
    },
    confirmModify() {
      if (this.modifySource !== 'noBillCodeModifyTime') {
        this.printPopVisible = true
      }
    },
    getOrderOutPickUpStatus(orderInfo) {
      return new Promise((resolve, reject) => {
        getAppointOrderOutPickUpStatusApi({
          platformId: orderInfo.platformId,
          orderId: orderInfo.kdgjOrderId
        })
          .then(res => {
            console.log('----getAppointOrderOutPickUpStatusApi:', res)
            if (res.status && res.result) {
              // insufficientBalance是否余额不足，true-余额不足 false-余额足
              // outSchedulePickUp是否定时取超时 true-超时 false-没超时
              resolve({
                insufficientBalance: res.result.insufficientBalance,
                outSchedulePickUp: res.result.outSchedulePickUp,
                status: true
              })
              return
            }
            showTip(res.message, '', 2000)
            resolve({ insufficientBalance: false, outSchedulePickUp: false, status: false })
          })
          .catch(err => {
            resolve({ insufficientBalance: false, outSchedulePickUp: false, status: false })
            console.log(err)
          })
      })
    },
    // 进入页面刷新控制
    setRefreshFlag(e) {
      const refreshFlag = e && e.detail ? e.detail : false
      this.setData({
        refreshFlag
      })
    },

    // 订单详情
    detailEvent(e) {
      // console.log(e);
      this.setData({
        refreshFlag: true
      })
      uni.navigateTo({
        // “？”后面是拼接的参数，用于页面间数据传递
        url: `/pagesActivity/printingDetail/printingDetail?list=${encodeURIComponent(JSON.stringify(e.detail.list))}`
      })
    },

    // 更多操作
    moreEvent(e) {
      this.moreOperations.onMore({
        ind: e.detail.ind,
        submit: e.detail.submit,
        eface: e.detail.eface,
        repeat: false,
        list: e.detail.list,
        canShowFaceBtn: e.detail.canShowFaceBtn
      })
    },

    // 取消订单
    refreshEvent() {
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
    },
    refreshData() {
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
    },
    // 时间范围查询
    timeRangeEvent(e) {
      this.printing.timeRangeEvent(e)
    },

    // 搜索框查询
    searchEvent(e) {
      if (!app.globalData.store.getters.mobile) {
        return
      }
      this.printing.setData({
        value: this.filterObj.search
      })
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
    },

    // 判断列表是否为空
    emptyEvent(e) {
      this.setData({
        isEmpty: e.detail
      })
    },
    // 更改定时取上门时间
    showNoBillCodeModifyTime(e) {
      if (e.data && e.data.length > 0) {
        this.printData = e.data
        this.modifySource = 'noBillCodeModifyTime'
        console.log('-----showNoBillCodeModifyTime:', this.printData[0])
        this.orderInfo = this.printData[0]
        this.$nextTick(() => {
          this.timePickerVisible = true
        })
      }
    },
    // 弹出电子面单账户
    openEfaceEvent(e) {
      console.log(e, 'openEfaceEvent-e')
      const isInclude = e?.data?.some(item => item.downOrderType === 1)
      if (!isInclude && !e?.isCourier && !e?.data[0].billCode && !this.btnInfo?.hasElectronicAccountFlag) {
        this.$refs.handlerDialog.open()
        return
      }
      if (e.isCourier) {
        this.btnList = [
          {
            name: '确认',
            event: 'print',
            active: true
          }
        ]
      } else if (e.isGetMail) {
        this.btnList = [
          {
            name: '立即取号',
            event: 'print',
            active: true
          }
        ]
      } else {
        this.btnList = [
          {
            name: '立即打印',
            event: 'print',
            active: true
          }
        ]
      }
      this.printData = e.data
      this.isGetMail = e.isGetMail || false
      this.isBatchPrint = e.isBatchPrint || false
      this.isRepeat = e.isRepeat || false
      this.isCourier = e.isCourier || false
      if (this.isBatchPrint) {
        this.selectIncrement = []
      }
      this.handlePickupTimeOutType(e)
    },
    // 处理中通优惠寄超时逻辑
    handlePickupTimeOutType(e) {
      if (e.isCourier) {
        this.printPopVisible = true
      } else if (e.isGetMail) {
        this.handleOrderOutPickUpStatus('getMail')
      } else {
        this.handleOrderOutPickUpStatus('directPrint')
      }
    },
    async handleOrderOutPickUpStatus(type) {
      console.log(this.printData)
      let totalFee = 0
      // 判断是中通优惠寄余额
      if (this.printData && this.printData.length === 1 && this.printData[0].downOrderType === 1) {
        const des = await getPriceApi({
          receiveProvince: this.printData[0].receiver && this.printData[0].receiver.recProvince,
          receiveCity: this.printData[0].receiver && this.printData[0].receiver.recCity,
          receiveDistrict: this.printData[0].receiver && this.printData[0].receiver.recCounty,
          sendProvince: this.printData[0].sender && this.printData[0].sender.sendProvince,
          sendCity: this.printData[0].sender && this.printData[0].sender.sendCity,
          sendDistrict: this.printData[0].sender && this.printData[0].sender.sendCounty,
          platformId: 'LocalStore',
          pickupType: this.printData[0].schedulePickUpTimeRangeType === 1 ? 1 : 2
        })
        if (des && des.status && des.result) {
          const totalFeeCur = des.result.totalFee || 0
          totalFee = accAdd(totalFee, totalFeeCur)
          const freightBalance = des.result.freightBalance || 0
          if (totalFee > freightBalance) {
            this.canAffordOrder = false
            uni.showModal({
              title: '“优惠寄运费”余额不足',
              content: `钱包“优惠寄运费”余额充足才可打单发货\r\n当前余额￥${freightBalance}`,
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
        } else {
          uni.showToast({
            title: '获取价格信息失败',
            icon: 'none',
            mask: true
          })
          return
          // throw new Error('获取价格信息失败')
        }
      }
      // 判断是中通优惠寄定时取
      if (
        this.printData &&
        this.printData.length === 1 &&
        this.printData[0].downOrderType === 1 &&
        this.printData[0].pickupTimeType === 2
      ) {
        const des = await this.getOrderOutPickUpStatus(this.printData[0])
        if (des.status && des.insufficientBalance) {
          uni.showModal({
            title: '“管家钱包-优惠寄运费”余额不足',
            content: '当前参与的“中通优惠寄”活动，需钱包“优惠寄运费”余额充足才可打单发货，现在去充值？',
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
        } else if (des.status && des.outSchedulePickUp) {
          this.modifySource = type
          console.log('-----handleOrderOutPickUpStatus:', this.printData[0])
          this.orderInfo = this.printData[0]
          this.$nextTick(() => {
            this.timePickerVisible = true
          })
        } else if (des.status) {
          this.printPopVisible = true
        }
        return
      }
      this.printPopVisible = true
    },

    // 弹出打印机列表
    printerEvent(e) {
      // if (e.detail.devices.length > 1) {
      //   this.moreOperations.onPrinter(e)
      // } else {
      //   this.moreOperations.onPrinterLink(e)
      // }
    },
    async pageQueryStraightChainReconciliation() {
      const loginRes = await this.$handleUserLogin(false)
      if (!loginRes) return
      const orderEndDate = dayjs(new Date()).format('YYYY-MM-DD 23:59:59')
      const orderStartDate = dayjs(new Date())
        .add(-6, 'day')
        .format('YYYY-MM-DD 00:00:00')
      pageQueryStraightChainReconciliationApi({
        billCodeList: [],
        orderEndDate,
        orderStartDate,
        pageNum: 1,
        pageSize: 20,
        settlementEndDate: '',
        settlementStartDate: '',
        settlementStatus: 2
      }).then(res => {
        if (res.status && res.result && res.result.list && res.result.list.length > 0) {
          uni.showModal({
            title: '',
            content: '系统检测到您的扣款失败订单，为避免影响后续的打单发货，请及时充值。',
            cancelText: '失败订单',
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
                // 跳转失败订单
              }
            }
          })
        }
      })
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

    async onShowLoad() {
      const isLogin = !app.globalData.store.getters.mobile
      if (this.isLogin != isLogin) {
        this.pageQueryStraightChainReconciliation()
        this.refreshEvent()
        this.setData({
          isLogin
        })
      }
      console.log('this.refreshFlag===>', this.refreshFlag)
      if (!this.refreshFlag) {
        // 每次点击进行数据刷新
        if (uni.getStorageSync('newOrder')) {
          // 暂时屏蔽
          this.searchTime.timeChuan({
            date: this.filterObj.range
          })
          uni.removeStorageSync('newOrder')
          return
        }

        if (uni.getStorageSync('shopId')) {
          // 暂时屏蔽
          this.searchTime.timeChuan({
            date: this.filterObj.range
          })
        } else {
          if (!app.globalData.store.getters.mobile) {
            return
          }
          this.printing.onPullDownRefreshEvent()
        }
      }
      const loginRes = await this.$handleUserLogin(false)
      if (!loginRes) return
      getUserHobby({
        mode: '0'
      }).then(res => {
        if (res.status) {
          this.setData({
            // preferenceValue  1：提交给快递员，0：直接打印，3：提交给供货商
            showSubmitCourier: res.result.preferenceValue
          })
        }
      })
      this.setData({
        isLogin: !app.globalData.store.getters.mobile,
        refreshFlag: false
      })
      this.printing.getDiscountBillActivity()
      app.globalData.tabbarIndex = 1
      this.queryEaccountBindGuide()
    },

    faceEvent() {
      // console.log('占位：函数 faceEvent 未声明');
    },
    resetFilter() {
      this.$refs.searchTimeFilter && this.$refs.searchTimeFilter.concelFilter()
    },
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
        if (res.status && res.result) {
          uni.setStorageSync('serverProtocolVersion', res.result)
          this.$refs.ztoProtocolConfirm.initData()
        }
      })
    }
  }
}
</script>
<style scoped>
.haokuaiView {
  margin-top: 190rpx;
}
</style>
