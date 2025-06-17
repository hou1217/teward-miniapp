<template>
  <view class="container">
    <view class="send-main-container">
      <head-time ref="headTime" :orderDetail="orderDetail" :isSwitch="isSwitch" @reloadData="reloadData"></head-time>
      <order-info :obj="orderDetail"></order-info>
    </view>
    <order-footer-submit
      v-if="orderDetail && (orderDetail.status === 1 || (orderDetail.status === 4 && orderDetail.payStatus === 8))"
      :orderDetail="orderDetail"
      :submitDisable="!orderDetail.showPay"
      @concelOrders="concelOrders"
      @orderPay="pay"
      @confirmReceiveCash="confirmReceiveCash"
    ></order-footer-submit>

    <zto-dialog
      ref="dialogPayMulConfirm"
      :content="mulAlertStr"
      :contPosition="'center'"
      :maskClick="true"
      :isShowTitle="false"
      :btnList="payTypeBtnList"
      @concelMul="concelMul"
      @confirmMul="confirmMul"
    >
    </zto-dialog>
  </view>
</template>
<script>
import { PAY_TYPE } from '@/constants/constants'
import orderInfo from './components/orderInfo.vue'
import headTime from './components/headTime.vue'
import orderFooterSubmit from './components/orderFooterSubmit.vue'
import {
  cancelTradeOrderApi,
  electronicRechargeOrderDetailApi,
  toAppPay,
  confirmReceiptRefundApi
} from '@/api/buySheet/buySheet'
import { listOrderDetailApi } from '@/api/sheetRecharge/index'
import { showTip } from '@/utils/util'
import { wxPay } from '@/pagesPackage/mixins/wxPay'
import { alipayPay } from '@/pagesPackage/mixins/alipayPay'
import { getPlatform } from '@/utils/compatible'

export default {
  components: {
    headTime,
    orderInfo,
    orderFooterSubmit
  },
  mixins: [
    // #ifdef MP-WEIXIN
    wxPay,
    // #endif
    // #ifdef MP-ALIPAY
    alipayPay
    // #endif
  ],
  data() {
    return {
      options: null,
      orderNo: '',
      orderDetail: {},
      isFirst: true,
      platform: '',
      isPaying: false,
      orderNoCall: undefined,
      isSwitch: null,
      deleteItem: {},
      rechargeScene: '',
      mulAlertStr: '',
      payTypeBtnList: [
        {
          text: '取消',
          event: 'concelMul'
        },
        {
          text: '确认',
          event: 'confirmMul',
          active: true
        }
      ],
      mulAlertType: 1, // 1 批量支付宝支付 2 批量取消
      subOrderNo: ''
    }
  },
  onLoad(options) {
    this.orderNo = options && options.orderNo ? options.orderNo : ''
    this.rechargeScene = options && options.rechargeScene ? options.rechargeScene : ''
    this.subOrderNo = options && options.subOrderNo ? options.subOrderNo : ''
    this.platform = getPlatform()
    this.detail()
  },
  onShow() {
    if (!this.isFirst) {
      this.detail()
    }
    this.isFirst = false

    if (this.orderNoCall) {
      this.queryDetail()
    }
  },
  onUnload() {
    this.orderNoCall = undefined
  },
  methods: {
    reloadData() {
      console.log('-----66:')
      this.isSwitch = ''
      this.detail()
    },
    detail() {
      electronicRechargeOrderDetailApi({
        subOrderNo: this.subOrderNo
      })
        .then(res => {
          if (res && res.status && res.result) {
            let platformName = ''
            switch (res.result.eorderType) {
              case 1:
                platformName = '中通线下'
                break
              case 2:
                platformName = '淘宝'
                break
              case 3:
                platformName = '京东'
                break
              case 4:
                platformName = '协议快递员'
                break
              case 5:
                platformName = '拼多多'
                break
              case 6:
                platformName = '抖音'
                break
              case 7:
                platformName = '快手'
                break
              case 8:
                platformName = '视频号'
                break
              case 74:
                platformName = '星联'
                break
            }

            let rechargeSceneStr = ''
            switch (res.result.rechargeScene) {
              case 'ordinary':
                rechargeSceneStr = '普通充值'
                break
              case 'qrCode':
                rechargeSceneStr = '二维码充值'
                break
              case 'sms':
                rechargeSceneStr = '短信充值'
                break
              case 'batch':
                rechargeSceneStr = '批量充值'
                break
              case 'proxy':
                rechargeSceneStr = '代客充值'
                break
            }

            const status = res.result.status
            let statusStr = ''
            let bgColor = ''
            let statusColor = ''
            switch (status) {
              case null:
                statusStr = ''
                break
              case 1:
                statusStr = '待付款'
                bgColor = '#FDEAEB'
                statusColor = '#EB2A33'
                break
              case 2:
                statusStr = '待充号'
                bgColor = '#FDEAEB'
                statusColor = '#EB2A33'
                break
              case 3:
                statusStr = '已充号'
                bgColor = '#EBF9E9'
                statusColor = '#37C21B'
                break
              case 4:
                statusStr = '退款中'
                bgColor = '#FFF5E6'
                statusColor = '#FF9900'
                break
              case 5:
                statusStr = '已退款'
                bgColor = '#F2F3F5'
                statusColor = '#999'
                break
              case 6:
                statusStr = '已取消'
                bgColor = '#F2F3F5'
                statusColor = '#999'
                break
              case 7:
                statusStr = '已关闭'
                bgColor = '#F2F3F5'
                statusColor = '#999'
                break
              default:
                statusStr = ''
                break
            }
            // 是否展示立即支付
            let showPay = false
            if (this.platform === 'alipay' && [7, 8, 9, 10, 11, 12, 14].includes(res.result.payType)) {
              showPay = true
            }
            if (this.platform === 'weixin' && [2, 10, 11, 12, 14].includes(res.result.payType)) {
              showPay = true
            }

            this.orderDetail = {
              ...this.orderDetail,
              ...res.result,
              platformName,
              rechargeSceneStr,
              statusStr,
              showPay,
              bgColor,
              statusColor
            }
            if (this.orderDetail.status === 1 && this.isSwitch !== '') {
              this.$refs.headTime.startTimeData()
            }
          } else {
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
          }
        })
        .catch(err => {
          showTip(err.message || '网络异常，请稍后重试', '', 2000)
        })
    },
    concelOrders() {
      if (this.rechargeScene === 'batch' || this.rechargeScene === 'proxy') {
        this.mulAlertStr = `当前订单为批量订单，确认取消订单后，同一批次订单将会一并取消`
        this.mulAlertType = 2
        this.$refs.dialogPayMulConfirm.open()
      } else {
        uni.showModal({
          title: '提示',
          content: '您确定要取消订单吗?',
          confirmText: '确认',
          cancelText: '取消',
          success: res => {
            if (res.confirm) {
              this.concelDeOrder()
            }
          }
        })
      }
    },
    async concelDeOrder() {
      try {
        const res = await cancelTradeOrderApi({
          orderNo: this.orderNo
        })
        if (res.status) {
          showTip('取消成功', '', 2000)
          // 刷新详情
          this.detail()
        } else {
          showTip(res.message || '网络异常，请稍后重试', '', 2000)
        }
      } catch (err) {
        showTip(err.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    concelMul() {
      this.$refs.dialogPayMulConfirm.close()
    },
    confirmMul() {
      const { orderNo, payType } = this.orderDetail
      if (this.mulAlertType === 1) {
        if (this.platform === 'alipay') {
          if (this.rechargeScene === 'batch') {
            if ([10, 11, 12].includes(payType)) {
              this.queryToAppPay(payType)
              return
            }
          }
        } else if (this.platform === 'weixin') {
          if (this.rechargeScene === 'batch') {
            if ([10, 11, 12].includes(payType)) {
              this.queryToAppPay(payType)
              return
            }
          }
        }

        this.alipayToPay()
      } else {
        this.concelDeOrder()
      }
    },
    async pay() {
      const { orderNo, payType } = this.orderDetail
      if (!orderNo) return
      if (this.isPaying) return
      this.isPaying = true
      if (this.platform === 'weixin') {
        if (this.rechargeScene === 'batch') {
          if ([10, 11, 12].includes(payType)) {
            this.isPaying = false
            try {
              const { status, result = {} } = await this.listOrderDetail()
              if (status) {
                // 批量
                this.mulAlertStr = `当前订单为批量订单，继续支付将会合并同一批次订单一并支付，合计${result.totalFee}元`
                this.mulAlertType = 1
                this.$refs.dialogPayMulConfirm.open()
              }
            } catch (error) {
              showTip(error.message || '网络异常，请稍后重试', '', 2000)
            }
            return
          }
        } else if ([10, 11, 12, 14].includes(payType)) {
          this.queryToAppPay(payType)
          return
        }
        // 微信端
        const result = await this.onCharge(orderNo, 2)
        if (result.flag) {
          this.detail()
        } else {
          showTip(result.message || '网络异常，请稍后重试', '', 2000)
        }
        this.isPaying = false
      } else if (this.platform === 'alipay') {
        if (this.rechargeScene === 'batch' || this.rechargeScene === 'proxy') {
          this.isPaying = false
          try {
            const { status, result = {} } = await this.listOrderDetail()
            if (status) {
              // 批量
              this.mulAlertStr = `当前订单为批量订单，继续支付将会合并同一批次订单一并支付，合计${result.totalFee}元`
              this.mulAlertType = 1
              this.$refs.dialogPayMulConfirm.open()
            }
          } catch (error) {
            showTip(error.message || '网络异常，请稍后重试', '', 2000)
          }
        } else {
          // 钱包支付-跳转收银台
          if ([10, 11, 12, 14].includes(payType)) {
            this.queryToAppPay(payType)
            return
          }
          this.alipayToPay()
        }
      }
    },
    async queryToAppPay(payType) {
      this.orderNoCall = this.orderNo
      const payRes = await toAppPay({
        orderNo: this.orderNo,
        payType: payType === 10 || payType === 12 ? 11 : payType
      })
      if (payRes.status && payRes.result) {
        uni.navigateTo({
          url: `/pagesActivity/openCasher/openCasher?url=${encodeURIComponent(payRes.result.nonceStr)}`
        })
      } else {
        showTip(payRes.message || '网络异常，请稍后重试', '', 2000)
      }
      this.isPaying = false
    },
    // 获取总费用
    listOrderDetail() {
      const params = {
        orderNo: this.orderNo
      }
      return new Promise((resolve, reject) => {
        listOrderDetailApi(params)
          .then(res => {
            resolve(res)
          })
          .catch(err => {
            reject(err)
          })
      })
    },
    async alipayToPay() {
      // 支付宝
      try {
        await this.onPayAlipay()
        const result = await this.onCharge(this.orderNo, 7)
        if (result.flag) {
          this.detail()
        } else {
          showTip(result.message || '网络异常，请稍后重试', '', 2000)
        }
        this.isPaying = false
      } catch (error) {
        // showToast('支付失败', '', 2000)
        this.isPaying = false
      }
    },
    // 查询支付是否成功
    queryDetail() {
      electronicRechargeOrderDetailApi({
        orderNo: this.orderNoCall
      }).then(res => {
        const { status, result } = res
        /**
         *1、支付成功：status为2、3、4、5：待充号、已充号、退款中、已退款
         *2、支付失败：status为6：已取消
         *3、超时未完成支付：status为7：已关闭
         */
        if (status) {
          if ([2, 3, 4, 5].includes(result.status)) {
            setTimeout(() => {
              showTip('支付成功', '', 2000)
            }, 1000)
          }
        } else {
          setTimeout(() => {
            showTip('支付失败，请重试', '', 2000)
          }, 1000)
        }
        this.detail()
        this.orderNoCall = undefined
      })
    },
    async confirmGetCash() {
      try {
        const res = await confirmReceiptRefundApi({
          subOrderNo: this.subOrderNo
        })
        if (res.status) {
          getApp().globalData.zcatTrack('支付详情页', '确认收到退款', '成功')
          showTip('操作成功', '', 2000)
          // 刷新详情
          this.detail()
        } else {
          getApp().globalData.zcatTrack('支付详情页', '确认收到退款', '失败')
          showTip(res.message || '网络异常，请稍后重试', '', 2000)
        }
      } catch (err) {
        showTip(err.message || '网络异常，请稍后重试', '', 2000)
      } finally {
        setTimeout(() => {
          uni.hideLoading()
        }, 3000)
      }
    },
    confirmReceiveCash() {
      getApp().globalData.zcatTrack('支付详情页', '确认收到退款')
      // #ifndef MP-ALIPAY
      uni.showModal({
        title: '确认收到退款',
        content: '确认收到退款后，订单即完成并关闭，请确保已收到网点退款再操作',
        confirmText: '确定',
        cancelText: '取消',
        confirmColor: '#006aff',
        cancelColor: '#999999',
        success: res => {
          if (res.confirm) {
            uni.showLoading()
            this.confirmGetCash()
          } else {
            getApp().globalData.zcatTrack('支付详情页', '确认收到退款', '取消')
          }
        }
      })
      // #endif
      // #ifdef MP-ALIPAY
      my.showModal({
        title: '确认收到退款',
        content: '确认收到退款后，订单即完成并关闭，请确保已收到网点退款再操作',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        confirmColor: '#006aff', // 确认按钮颜色
        cancelColor: '#999999', // 取消按钮颜色 - 确保格式正确
        success: res => {
          if (res.confirm) {
            uni.showLoading()
            this.confirmGetCash()
          } else {
            getApp().globalData.zcatTrack('支付详情页', '确认收到退款', '取消')
          }
        }
      })
      // #endif
    }
  }
}
</script>
<style lang="scss" scoped>
.container {
  background: #fff;
  width: 750rpx;
  min-height: 100vh;
  box-sizing: border-box;
  overflow: hidden;
  .send-main-container {
    width: 750rpx;
    padding-top: 0;
    border-radius: 0;
    .count-time {
      width: 750rpx;
      height: 60rpx;
      background: #fdeaeb;
      font-family: PingFang SC;
      font-size: 28rpx;
      line-height: 60rpx;
      text-align: center;
      color: #1f2835;
      animation: animate-stripes 0.25s linear 0s 1;
    }
  }
}
@keyframes animate-stripes {
  0% {
    height: 0;
  }
  25% {
    height: 15rpx;
  }
  50% {
    height: 30rpx;
  }
  75% {
    height: 45rpx;
  }
  100% {
    height: 60rpx;
  }
}
</style>
