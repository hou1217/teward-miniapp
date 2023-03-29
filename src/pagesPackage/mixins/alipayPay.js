import { SceneWallet } from 'ep-open-tool-mini'
import { toAppPay, wxLogin, getAlipayWallet } from '@/utils/service'
import { showToast } from '@/utils/util'

export const alipayPay = {
  data() {
    return {}
  },
  computed: {},
  onLoad() {},
  methods: {
    // 支付宝 - 充值逻辑
    onPayAlipay() {
      return new Promise((resolve, reject) => {
        // 判断是否开通钱包和代扣
        wxLogin()
          .then(async res => {
            const walletRes = await getAlipayWallet({ channel: 'alipayMiniProgram', authCode: res.authCode })
            if (walletRes.result) {
              const checked = await this.walletCheck(walletRes)
              if (checked) {
                resolve(true)
              }
              return
            }
            reject()
          })
          .catch(err => {
            reject()
          })
      })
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
      // 跳转场景钱包端签约页面
      SceneWallet.goToSign({
        bizScene: 'INNER_SCENE_WALLET',
        bindToken: walletRes.result.walletBindToken,
        returnUrl: walletRes.result.withHoldSignUrl
      })
    },
    // 跳转代扣签约页面
    toPaySignCenter(walletRes) {
      my.paySignCenter({
        signStr: walletRes.result.withHoldSignUrl,
        success: res => {
          console.log(res, '代扣签约成功回调')
          const result = JSON.stringify(res)
          switch (result.resultStatus) {
            case '7000':
              console.log('代扣开通成功')
              break
            case '6001':
            case '6002':
            case '7002':
              console.log('代扣开通失败')
              break
          }
        },
        fail: err => {
          console.log(err, '代扣签约失败回调')
        }
      })
    },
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
            if (payRes.status && payRes.result && payRes.result.nonceStr) {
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
        my.tradePay({
          orderStr: payRes.result.nonceStr,
          success(res) {
            // console.log('-----goPay0：', res)
            if (res.resultCode === '9000') {
              uni.showToast({
                title: `充值成功`,
                icon: 'none',
                mask: true
              })
              resolve({ status: true })
              return
            }
            if (res.resultCode === '4000') {
              showToast('订单处理失败', '', 2000)
            } else if (res.resultCode === '6001') {
              showToast('用户中途取消', '', 2000)
            } else if (res.resultCode === '6002') {
              showToast('网络连接出错', '', 2000)
            } else {
              showToast('支付失败', '', 2000)
            }
            resolve({ status: false })
          },

          fail(err) {
            resolve({ status: false })
            // console.log('-----goPay1：', err)
          }
        })
      })
    }
  }
}
