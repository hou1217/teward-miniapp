import { wxGetUserInfo, miniappLogin, wxLogin } from '@/utils/service'

const handleAlertLogin = () => {
  uni.showModal({
    title: '温馨提示',
    content: '登录后才可进行更多操作，请登录',
    cancelText: '暂不登录',
    confirmText: '立即登录',
    cancelColor: '#333333',
    confirmColor: '#0659EE',
    success(res) {
      uni.hideLoading()
      if (res.confirm) {
        uni.navigateTo({
          url: '/pages/authorization/authorization'
        })
      }
    }
  })
}
/**
 * isShowAlert: 静默登录不需要提示去登陆
 */
export const handleUserLogin = async (isShowAlert = true) => {
  const app = getApp()
  console.log('app', app)
  if (!app.globalData.store.getters.mobile) {
    try {
      // 是否授权
      const wxUeserRes = await wxGetUserInfo()
      console.log('wxUeserRes', wxUeserRes)
      if (!wxUeserRes) {
        if (isShowAlert) handleAlertLogin()
        return false
      }
      // 获取登录凭证
      const wxLoginRes = await wxLogin()
      console.log('wxLoginRes', wxLoginRes)
      if (!wxLoginRes) {
        if (isShowAlert) handleAlertLogin()
        return false
      }

      // 支付宝登录
      // #ifdef MP-ALIPAY
      const alipayLoginRes = await alipayLogin(wxLoginRes)
      if (!alipayLoginRes) {
        if (isShowAlert) handleAlertLogin()
        return false
      }
      // #endif

      // 微信登录获取用户信息
      // #ifdef MP-WEIXIN
      const miniappLoginRes = await miniappLogin(wxLoginRes)
      if (!miniappLoginRes) {
        if (isShowAlert) handleAlertLogin()
        return false
      }
      // #endif
      console.log('miniappLoginRes', miniappLoginRes)
      if (!miniappLoginRes) {
        if (isShowAlert) handleAlertLogin()
        return false
      }
      return true
    } catch (error) {
      console.log(`Error: ${error}`)
      if (isShowAlert) handleAlertLogin()
      return false
    }
  }
  return true
}
