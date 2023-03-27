import { toAppPay } from '@/utils/service'

export const wxPay = {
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
            if (payRes.status) {
              const paydes = await that.goPay(payRes)
              console.log('----toAppPay0:', paydes)
              if (paydes && paydes.status) {
                resolve({ flag: true })
                return
              }
              console.log('----toAppPay1:')
              uni.hideLoading()
              resolve({ flag: false, message: paydes.err.message || '网络异常，请稍后重试' })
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
          timeStamp: payRes.result.timeStamp,
          nonceStr: payRes.result.nonceStr,
          package: payRes.result.prepayId,
          signType: payRes.result.signType,
          paySign: payRes.result.paySign,

          success(res) {
            console.log('----goPay0:', res)
            uni.showToast({
              title: `充值成功`,
              icon: 'none',
              mask: true
            })
            resolve({ status: true })
          },

          fail(err) {
            console.log('----goPay1:', err)
            resolve({ status: false, err: err || {} })
            // console.log('onCharge', err)
          }
        })
      })
    }
  }
}
