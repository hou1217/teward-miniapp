import { SceneWallet } from 'ep-open-tool-mini'
import { wxLogin } from '@/utils/service'
import { dto } from '@/utils/userDto.js'
import { getAlipayWalletValidateContractSubjectApi, toAppPay } from '@/api/buySheet/buySheet'

export const alipayPay = {
  data() {
    return {}
  },
  computed: {},
  onLoad() {},
  methods: {
    // 支付宝 - 充值逻辑
    onPayAlipay(tradeNo) {
      const that = this
      const params = {
        channel: 'alipayMiniProgram',
        orderNo: tradeNo
      }
      return new Promise((resolve, reject) => {
        // 判断是否开通钱包和代扣
        wxLogin()
          .then(async res => {
            params.authCode = res.authCode
            const xToken = dto?.getUserDto?.xToken
            if (xToken) {
              params.orderUserToken = xToken
            }
            const walletRes = await getAlipayWalletValidateContractSubjectApi(params)
            if (walletRes.result) {
              const checked = await that.walletCheck(walletRes)
              if (checked) {
                resolve(true)
                return
              }
              reject()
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
      console.log('----0---')
      // 未开通钱包 && 未开通代扣
      if (!walletRes.result.walletStatusOpened && !walletRes.result.withHoldStatusOpened) {
        checked = false
        this.toSceneWallet(walletRes)
      }
      // 未开通钱包 &&  已开通代扣（非常规场景）
      if (!walletRes.result.walletStatusOpened && walletRes.result.withHoldStatusOpened) {
        console.log('----1---')
        checked = false
        this.toSceneWallet(walletRes)
      }
      // 已开通钱包 && 未开通代扣
      if (walletRes.result.walletStatusOpened && !walletRes.result.withHoldStatusOpened) {
        console.log('----2---')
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
      const signUrl = SceneWallet.getSignUrl({
        bizScene: 'INNER_SCENE_WALLET',
        bindToken: walletRes.result.walletBindToken,
        returnUrl: walletRes.result.withHoldSignUrl
      })
      my.paySignCenter({
        signStr: signUrl,
        success: result => {
          // console.log('----toPaySignCenter0:', res)
          // const result = JSON.stringify(res)
          switch (result.resultStatus) {
            case '7000':
              uni.showToast({
                title: '开通成功！',
                icon: 'none',
                mask: true
              })
              break
            case '6001':
            case '6002':
            case '7002':
              uni.showToast({
                title: '开通失败，请重试！',
                icon: 'none',
                mask: true
              })
              break
          }
        },
        fail: err => {
          // console.log('----toPaySignCenter1:', err)
          uni.showToast({
            title: '开通失败，请重试！',
            icon: 'none',
            mask: true
          })
        }
      })
    },
    // 充值
    onCharge(tradeNo, payType) {
      const that = this
      uni.showLoading({
        title: '加载中...',
        mask: true
      })

      return new Promise((resolve, reject) => {
        toAppPay({ payType, orderNo: tradeNo })
          .then(async payRes => {
            if (payRes.status && payRes.result && payRes.result.nonceStr) {
              uni.hideLoading()
              const paydes = await that.goPay(payRes)
              if (paydes && paydes.status) {
                resolve({ flag: true })
                return
              }
              resolve({ flag: false, message: paydes.message })
              return
            }
            uni.hideLoading()
            resolve({ flag: false, statusCode: payRes.statusCode, message: payRes.message || '网络异常，请稍后重试' })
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
            if (res.resultCode === '9000') {
              uni.showToast({
                title: `支付完成`,
                icon: 'none',
                mask: true
              })
              resolve({ status: true })
              return
            }
            let msg = '支付失败'
            if (res.resultCode === '4000') {
              msg = '订单处理失败'
            } else if (res.resultCode === '6001') {
              msg = '用户中途取消'
            } else if (res.resultCode === '6002') {
              msg = '网络连接出错'
            }
            resolve({ status: false, message: msg })
          },
          fail(err) {
            resolve({ status: false, message: '支付失败' })
          }
        })
      })
    }
  }
}
