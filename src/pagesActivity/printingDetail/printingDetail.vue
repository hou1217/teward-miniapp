<template>
  <view class="container">
    <view v-if="orderInfo.billCode !== null" class="top">
      <block v-if="orderInfo.billCode">
        <canvas canvas-id="barcode" class="barcode" />
      </block>
      <view class="num" :data-value="orderInfo.billCode" @tap.stop.prevent="copyValue(orderInfo.billCode)">
        {{ orderInfo.billCode }}
        <view class="copy-img"></view>
        <text style="font-size: 22rpx; color: #999">复制</text>
      </view>
      <view class="num1">{{ orderInfo.bigpen === null ? '密文数据不影响打印' : orderInfo.bigpen }}</view>
      <view class="top_item">{{ orderInfo.bagPackage }}</view>
      <view class="top_item1">{{ orderInfo.modifyDate ? formatDateChange(orderInfo.modifyDate) : '' }}</view>
    </view>

    <printDetail
      id="printDetail"
      ref="printDetail"
      :print="print"
      :list="list"
      :orderIncrementList="orderIncrementList"
      :billInfo="billInfo"
      :order-info="orderInfo"
      :from="from"
      :goods-info="goodsInfo"
      :sub-list="subList"
      @edit="editOrder"
      @submit="submitEvent"
      @more="moreEvent"
      @openEface="openEfaceEvent"
      @printer="printerEvent"
      @hasBillPrint="hasBillPrintEvent"
      @cancelProxyOrder="cancelProxyOrder"
      @sureOrder="sureOrder"
    ></printDetail>
    <!-- 更多操作 -->
    <moreOperations
      ref="moreOperationsRef"
      :supplierItem="supplierItem"
      @refresh="refreshEvent"
      @print="printDetail"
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
      :isSafeArea="true"
      :is-courier="isCourier"
      @close="closePrintPop"
      @show-empty-dialog="showEmptyDialog"
    ></print-pop>
    <privacy-pop></privacy-pop>
    <zto-handler-dialog ref="handlerDialog" title="您还没有可使用的电子面单账号， 请先绑定" :btnInfo="btnInfo">
    </zto-handler-dialog>
    <zto-reset-time-picker
      v-if="timePickerVisible"
      :order-info="orderDetailInfo"
      @close="closeTimePicker"
      @refresh="refreshEvent"
    ></zto-reset-time-picker>
  </view>
</template>

<script>
import moreOperations from '@/components/moreOperations/moreOperations'
import printDetail from '../components/printDetail/printDetail'
import { cancelProxyOrder, getPriceApi } from '@/utils/service'
import { selectOrderInfoV2 } from '@/api/print/print'
import wxbarcode from '@/components/barcode/index'
import { event } from '@/utils/util'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import printPop from '@/components/print-pop/print-pop.vue'
import { eaccountBindGuideApi } from '@/api/optimize/optimize'
import print from '@/pages/components/print/print.vue'

const utils = require('@/utils/util')

const app = getApp()
export default {
  components: {
    print,
    printPop,
    PrivacyPop,
    moreOperations,
    printDetail
  },
  data() {
    return {
      timePickerVisible: false,
      orderDetailInfo: {},
      isCourier: false,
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
      orderIncrementList: [],
      width: 424,
      height: 70,
      list: [],
      print: true,
      orderInfo: {
        billCode: '',
        bigpen: '',
        bagPackage: '',
        modifyDate: ''
      },
      goodsInfo: [],
      subList: {
        shopName: '',
        staffName: '',
        printDateTime: []
      },
      billInfo: {},
      from: '',
      supplierItem: null,
      // 选择的供货商信息
      orderFromOptions: [
        {
          value: 'TaoBao',
          label: '淘宝'
        },
        {
          value: 'Jd',
          label: '京东'
        },
        {
          value: 'Pdd',
          label: '拼多多'
        },
        {
          value: 'Vdian',
          label: '微店'
        },
        {
          value: 'YouZan',
          label: '有赞'
        },
        {
          value: 'JuanPi',
          label: '卷皮'
        },
        {
          value: 'BeiBei',
          label: '贝贝网'
        },
        {
          value: 'MoGuJie',
          label: '蘑菇街'
        },
        {
          value: 'MeiLiShuo',
          label: '美丽说'
        },
        {
          value: 'Zhe800',
          label: '折800'
        },
        {
          value: 'YouLiang',
          label: '有量'
        },
        {
          value: 'Yhd',
          label: '一号店'
        },
        {
          value: 'Gome',
          label: '国美在线'
        },
        {
          value: 'KuaiShou',
          label: '快手'
        },
        {
          value: 'DangDang',
          label: '当当网'
        },
        {
          value: 'LocalOffline',
          label: '线下'
        },
        {
          value: 'LocalStore',
          label: '门店'
        },
        {
          value: 'LuBan',
          label: '抖音'
        },
        {
          value: 'OpenKDGJ',
          label: '自主对接'
        }
      ],
      btnInfo: {}
    }
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(ops) {
    let url = ''
    url = `/pagesPackage/orderWay/index?billCode=${this.orderInfo.billCode || ''}&expressNo=${this.orderInfo
      .expressNo || ''}&phone=${this.orderInfo.sendMobile || this.orderInfo.recMobile || ''}`
    // url = '/pages/index/index?billCode=' + this.orderInfo.billCode;
    console.log(this.maskedName(this.orderInfo.sendMan))
    return {
      title: `运单号：${this.orderInfo.billCode || '暂无'} [${this.orderInfo.sendProvince || ''} ${this.maskedName(
        this.orderInfo.sendMan
      )}]寄给[${this.orderInfo.recProvince || ''} ${this.maskedName(this.orderInfo.recMan)}]`,
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
      success(res) {
        console.log('res', res)
      }
    }
  },
  onReady() {},
  onLoad(options) {
    // 获取页面传递的订单数据
    console.log('订单信息', JSON.parse(decodeURIComponent(options.list)))
    // 获得moreOperations组件
    // this.moreOperations = this.$refs.moreOperations;
    if (options.list) {
      this.setData({
        list: [JSON.parse(decodeURIComponent(options.list))],
        from: options.from || ''
      })
    }

    this.get_page_data()
    this.queryEaccountBindGuide()
  },
  onShow() {
    this.supplierItem = uni.getStorageSync('selectedSupplier') || null
    this.get_page_data()
  },
  methods: {
    closeTimePicker() {
      this.timePickerVisible = false
    },
    sureOrder(item) {
      this.orderDetailInfo = item
      this.timePickerVisible = true
    },
    maskedName(data) {
      if (!data) return ''
      const length = data.length
      if (length <= 1) return data // 如果名字长度小于等于2，则直接返回
      if (length === 2) return `${data.substring(0, 1)}*`
      return `${data.substring(0, 1)}*${data.substring(length - 1)}` // 返回前两个字符和后面用*替换的部分
    },
    showEmptyDialog() {
      this.printPopVisible = false
      if (this.orderInfo.downOrderType === 1) return
      this.$refs.handlerDialog.open()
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
    closePrintPop() {
      this.printPopVisible = false
    },
    formatDateChange(date) {
      return utils.formatTime(new Date(date))
    },
    hasBillPrintEvent() {
      this.$refs.moreOperationsRef.onRepeat({
        repeat: true
      })
    },
    async printDetail(e) {
      console.log(e)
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
        if (e.data[0].downOrderType === 1) {
          const des = await getPriceApi({
            receiveProvince: e.data[0].receiver && e.data[0].receiver.recProvince,
            receiveCity: e.data[0].receiver && e.data[0].receiver.recCity,
            receiveDistrict: e.data[0].receiver && e.data[0].receiver.recCounty,
            sendProvince: e.data[0].sender && e.data[0].sender.sendProvince,
            sendCity: e.data[0].sender && e.data[0].sender.sendCity,
            sendDistrict: e.data[0].sender && e.data[0].sender.sendCounty,
            platformId: 'LocalStore',
            pickupType: e.data[0].pickupTimeType === 1 ? 1 : 2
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
              return false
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
        }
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
      this.printPopVisible = true
      // this.$refs.printDetail.handleSurePrint(e)
    },
    // 撤回订单
    cancelProxyOrder() {
      const that = this
      uni.showModal({
        title: '提示',
        content: `确定要撤回吗？订单撤回后供
货商将不可以再打印`,
        cancelText: '取消',
        confirmText: '撤回订单',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(res) {
          if (res.confirm) {
            cancelProxyOrder({
              cancelOrderRequest: JSON.stringify({
                id: that.orderInfo.id,
                reason: '买家取消订单了'
              })
            }).then(res => {
              if (res.status) {
                uni.showToast({
                  title: '撤回代理订单成功!',
                  icon: 'none',
                  mask: true
                })
                event.trigger('REFRESH-PRINTING')
                uni.navigateBack({
                  delta: 1
                })
              } else {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
              }
            })
          } else if (res.cancel) {
          }
        }
      })
    },

    // 编辑快递
    editOrder() {
      if (this.orderInfo && (this.orderInfo.orderChannel === 9 || this.orderInfo.orderChannel === 10)) {
        uni.showModal({
          title: '消费者下单，暂不支持修改',
          showCancel: false,
          confirmText: '我知道了'
        })
        return
      }
      uni.navigateTo({
        url: `/pagesPackage/editExpress/editExpress?list=${JSON.stringify({
          kdgjOrderId: this.orderInfo.id,
          ...this.orderInfo
        })}`
      })
    },

    // 加载页面
    async get_page_data(submitted) {
      this.selectIncrement = uni.getStorageSync('selectIncrement') || []
      // 提交给协议快递员成功后隐藏提交按钮
      if (submitted) {
        this.setData({
          'list[0].platStatus': '1'
        })
      }

      const list = this.list[0]
      console.log('list数据：', this.list[0])
      try {
        uni.showLoading()
        const res = await selectOrderInfoV2({
          id: list.kdgjOrderId,
          shopId: list.shopId,
          plateFormID: list.plateFormID
        })
        uni.hideLoading({ noConflict: true })
        if (res.status) {
          const orderInfo = res.result.orderInfo
          orderInfo.platformCode = orderInfo.platformId
          orderInfo.platformId = this.formatOrder(orderInfo.platformId)
          orderInfo.shopName = res.result.shopName || ''
          this.setData(
            {
              billInfo: res.result.billInfo || {},
              orderInfo,
              goodsInfo: res.result.goodsInfo,
              orderIncrementList: res.result.orderIncrementList || [],
              subList: {
                shopName: res.result.shopName,
                staffName: res.result.staffName,
                printDateTime: res.result.printDateTime ? res.result.printDateTime.join(',').split('\n') : null
              },
              'list[0].billCode': orderInfo.billCode,
              'list[0].isDetail': true
            },
            () => {
              if (this.orderInfo.billCode) {
                wxbarcode.barcode('barcode', this.orderInfo.billCode, this.width, this.height)
              }
            }
          )
        }
      } catch (err) {
        uni.hideLoading({ noConflict: true })
        console.warn('订单详情', err)
      }
    },

    // 更多
    moreEvent() {
      const list = this.list[0]
      this.$refs.moreOperationsRef.onMore({
        ind: '',
        submit: true,
        eface: !!this.orderInfo.billCode,
        repeat: false,
        list,
        canShowFaceBtn: false
      })
    },

    // 订单来源
    formatOrder(e) {
      let orderFrom = ''

      if (!e) {
        return ''
      }

      this.orderFromOptions.forEach(item => {
        if (item.value === e) {
          orderFrom = `${item.label}订单`
        }
      })
      return orderFrom
    },

    // 取消订单
    refreshEvent(e) {
      if (e.detail.refresh_current_page) {
        this.get_page_data(e.detail.submitted)
        event.trigger('REFRESH-PRINTING')
        return
      }

      event.trigger('REFRESH-PRINTING')
      uni.navigateBack({
        delta: 1
      })
    },

    // 提交给快递员
    submitEvent() {
      this.$refs.moreOperationsRef.onSubmitToExpressor({
        list: this.list[0]
      })
    },

    // 弹出电子面单账户
    openEfaceEvent(e) {
      console.log(e)
      const isInclude = e?.data?.some(item => item.downOrderType === 1)
      if (!isInclude && !e?.isCourier && !e?.data[0].billCode && !this.btnInfo?.hasElectronicAccountFlag) {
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
      this.printPopVisible = true
      // this.$refs.moreOperationsRef.onGetFaceList({
      //   print_select_eface: true,
      //   data: list
      // })
    },

    // 弹出打印机列表
    printerEvent(e) {
      // if (e.detail.devices.length > 1) {
      //   this.$refs.moreOperationsRef.onPrinter(e)
      // } else {
      //   this.$refs.moreOperationsRef.onPrinterLink(e)
      // }
    },

    copyValue(value) {
      utils.copyValue(value)
      console.log('占位：函数 copyValue 未声明')
    },
    refreshData() {
      this.get_page_data()
    }
  }
}
</script>
<style>
.container {
  width: 100%;
  background-color: #fff;
}

.top {
  text-align: center;
  padding-top: 30rpx;
}

.num,
.num1 {
  color: #333;
  font-weight: bold;
  line-height: 70rpx;
  border-bottom: 1px solid #e6e6e6;
}

.num {
  font-size: 32rpx;
}

.top_item1,
.top_item,
.num1 {
  font-size: 28rpx;
}

.top_item1,
.top_item {
  display: inline-block;
  width: 50%;
  line-height: 70rpx;
  vertical-align: top;
  box-sizing: border-box;
}

.top_item {
  border-right: 1px solid #e6e6e6;
}

.barcode {
  width: 424rpx;
  height: 70rpx;
  margin: 0 auto;
}
</style>
