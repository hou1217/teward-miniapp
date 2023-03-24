<template>
  <view class="container">
    <view class="send-main-container">
      <order-info :obj="orderDetail"></order-info>
    </view>
    <order-footer-submit
      v-if="orderDetail && orderDetail.status === 1"
      @concelOrders="concelOrders"
      @orderPay="pay"
    ></order-footer-submit>
  </view>
</template>
<script>
import orderInfo from './components/orderInfo.vue'
import orderFooterSubmit from './components/orderFooterSubmit.vue'
import { cancelOrderApi, electronicRechargeOrderDetailApi } from '@/utils/service'
import { showToast } from '@/utils/util'
import { wxPay } from '@/pagesPackage/mixins/wxPay'
import { getPlatform } from '@/utils/compatible'

export default {
  components: {
    orderInfo,
    orderFooterSubmit
  },
  mixins: [wxPay],
  data() {
    return {
      options: null,
      orderNo: '',
      orderDetail: {},
      isFirst: true,
      platform: ''
    }
  },
  onLoad(options) {
    this.orderNo = options && options.orderNo ? options.orderNo : ''
    this.platform = getPlatform()
    this.detail()
  },
  onShow() {
    if (!this.isFirst) {
      this.detail()
    }
    this.isFirst = false
  },
  methods: {
    detail() {
      // this.orderDetail = {
      //   lastTime: '2022-03-24 17:35:29',
      //   orderNo: '124543877877989376',
      //   siteCode: '02100',
      //   quantity: '100',
      //   payTime: '2022-03-24 17:35:29',
      //   shopName: '抖音7960',
      //   siteName: '上海',
      //   eorderName: '菜鸟电子面单',
      //   currentTime: '2022-03-24 17:35:29',
      //   payType: '2',
      //   totalFee: '100.88',
      //   price: '0.01',
      //   statusName: '待支付',
      //   refundPayTime: '2022-03-24 17:35:29',
      //   electronicAccount: 'ZTO811619334',
      //   shopId: '7960',
      //   payName: '微信',
      //   orderDate: '2022-03-24 17:35:29',
      //   status: 1,
      //   money: 1000
      // }
      // 接口给的晚
      electronicRechargeOrderDetailApi({
        orderNo: this.orderNo
      })
        .then(res => {
          if (res.status) {
            this.orderDetail = {
              ...this.orderDetail,
              ...res.result
            }
          }
        })
        .catch(err => {
          showToast(err.message || '网络异常，请稍后重试', '', 2000)
        })
    },
    async concelOrders(e) {
      if (!(e && e.orderNo)) return
      try {
        const res = await cancelOrderApi({
          orderNo: e.orderNo
        })
        if (res.status) {
          // 获取充值记录
          this.handleSearch()
        } else {
          showToast(res.message || '网络异常，请稍后重试', '', 2000)
        }
      } catch (err) {
        showToast(err.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    async pay(e) {
      if (!(e && e.orderNo)) return
      if (this.platform === 'weixin') {
        // 微信端
        const result = await this.onCharge(e.orderNo)
        if (result.flag) {
          this.detail()
        } else {
          showToast(result.message || '网络异常，请稍后重试', '', 2000)
        }
      } else if (this.platform === 'alipay') {
        // 支付宝
      }
    }
  }
}
</script>
<style></style>
