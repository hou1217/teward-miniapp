import { wxGetUserInfo, miniappLogin, wxLogin, alipayLogin } from '@/utils/service'

let handleFlag = true // 解决同时调用多次用户信息接口，避免重复弹窗
export const handleAlertLogin = (cancelUrl = null) => {
  uni.showModal({
    title: '温馨提示',
    content: '登录后才可进行更多操作，请登录',
    cancelText: '暂不登录',
    confirmText: '立即登录',
    cancelColor: '#333333',
    confirmColor: '#0659EE',
    success(res) {
      uni.hideLoading()
      handleFlag = true
      if (res.confirm) {
        uni.navigateTo({
          url: '/pages/authorization/authorization'
        })
      } else if (res.cancel) {
        if (cancelUrl)
          uni.navigateTo({
            url: cancelUrl
          })
      }
    }
  })
}
// 登陆页面不需要提示登录弹层
// eslint-disable-next-line no-unused-vars
const isForbitPage = () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  if (currentPage?.route) {
    const forbitPage = ['pages/authorization/authorization'].includes(currentPage.route)
    return forbitPage
  }
  return false
}
/**
 * showAlert: 直接提示去登陆,不去静默登录
 * cancelUrl:点击取消后跳转的页面路径
 */
export const handleUserLogin = async (showAlert = true, cancelUrl = null) => {
  if (!handleFlag) return
  handleFlag = false
  const app = getApp()
  if (!app.globalData.store.getters.mobile) {
    if (showAlert) {
      handleAlertLogin(cancelUrl)
      return false
    }
    try {
      console.log('----00')
      // 是否授权
      // #ifdef MP-WEIXIN
      const wxUeserRes = await wxGetUserInfo()
      if (!wxUeserRes) {
        handleFlag = true
        return false
      }
      // #endif
      console.log('----11')
      // 获取登录凭证
      const wxLoginRes = await wxLogin()
      if (!wxLoginRes) {
        handleFlag = true
        return false
      }

      console.log('----22')
      // 支付宝登录
      // #ifdef MP-ALIPAY
      const alipayLoginRes = await alipayLogin(wxLoginRes)
      if (!alipayLoginRes) {
        handleFlag = true
        return false
      }
      // #endif
      console.log('----33')
      // 微信登录获取用户信息
      // #ifdef MP-WEIXIN
      const miniappLoginRes = await miniappLogin(wxLoginRes)
      if (!miniappLoginRes) {
        handleFlag = true
        return false
      }
      // #endif
    } catch (error) {
      console.log(`Error: ${error}`)
      handleFlag = true
      return false
    }
  }

  handleFlag = true
  return true
}
