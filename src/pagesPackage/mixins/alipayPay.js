import { toAppPay } from '@/utils/service'

export const alipayPay = {
  data() {
    return {}
  },
  computed: {},
  onLoad() {},
  methods: {
    // 充值
    onCharge(tradeNo) {
      const that = this
      uni.showLoading({
        title: '加载中...',
        mask: true
      })

      return new Promise((resolve, reject) => {
        toAppPay({ tradeNo })
          .then(async payRes => {
            if (payRes.status && payRes.result && payRes.result.orderInfo) {
              const paydes = await that.goPay(payRes)
              uni.hideLoading()
              if (paydes && paydes.status) {
                resolve({ flag: true })
                return
              }
              resolve({ flag: false, message: '支付失败' })
              return
            }
            uni.hideLoading()
            resolve({ flag: false, message: payRes.message || '网络异常，请稍后重试' })
          })
          .catch(err => {
            uni.hideLoading()
            resolve({ flag: false, message: err.message || '网络异常，请稍后重试' })
          })
      })
    },
    goPay(payRes) {
      return new Promise((resolve, reject) => {
        uni.requestPayment({
          provider: 'alipay',
          orderInfo: payRes.result.orderInfo,
          success(res) {
            uni.showToast({
              title: `充值成功`,
              icon: 'none',
              mask: true
            })
            resolve({ status: true })
          },

          fail(err) {
            resolve({ status: false })
            // console.log('onCharge', err)
          }
        })
      })
    }
  }
}
