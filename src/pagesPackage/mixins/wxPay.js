/*
 * @Descripttion:
 * @version:
 * @Author: congsir
 * @Date: 2023-03-29 19:34:02
 * @LastEditors:
 * @LastEditTime: 2023-04-02 17:37:51
 */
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
        toAppPay({ payType: 2, tradeNo })
          .then(async payRes => {
            if (payRes.status) {
              const paydes = await that.goPay(payRes)
              if (paydes && paydes.status) {
                resolve({ flag: true })
                return
              }
              uni.hideLoading()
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
          timeStamp: payRes.result.timeStamp,
          nonceStr: payRes.result.nonceStr,
          package: payRes.result.prepayId,
          signType: payRes.result.signType,
          paySign: payRes.result.paySign,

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
