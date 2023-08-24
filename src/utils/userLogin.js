import { wxGetUserInfo, miniappLogin, wxLogin, alipayLogin } from '@/utils/service'

let handleFlag = true // 解决同时调用多次用户信息接口，避免重复弹窗
const handleAlertLogin = (cancelUrl = null) => {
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
      } else if (res.cancel) {
        if (cancelUrl)
          uni.navigateTo({
            url: cancelUrl
          })
      }

      handleFlag = true
    }
  })
}
// 登陆页面不需要提示登录弹层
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
 * showAlert: 静默登录不需要提示去登陆,cancelUrl:点击取消后跳转的页面路径
 */
export const handleUserLogin = async (showAlert = true, cancelUrl = null) => {
  if (!handleFlag) return
  handleFlag = false
  const app = getApp()
  if (!app.globalData.store.getters.mobile) {
    const forbitPage = await isForbitPage()
    const isShowAlert = !forbitPage && showAlert
    try {
      // 是否授权
      // #ifdef MP-WEIXIN
      const wxUeserRes = await wxGetUserInfo()
      if (!wxUeserRes) {
        if (isShowAlert) {
          handleAlertLogin(cancelUrl)
        } else {
          handleFlag = true
        }
        return false
      }
      // #endif

      // 获取登录凭证
      const wxLoginRes = await wxLogin()
      if (!wxLoginRes) {
        if (isShowAlert) {
          handleAlertLogin(cancelUrl)
        } else {
          handleFlag = true
        }
        return false
      }

      // 支付宝登录
      // #ifdef MP-ALIPAY
      const alipayLoginRes = await alipayLogin(wxLoginRes)
      if (!alipayLoginRes) {
        if (isShowAlert) {
          handleAlertLogin(cancelUrl)
        } else {
          handleFlag = true
        }
        return false
      }
      // #endif

      // 微信登录获取用户信息
      // #ifdef MP-WEIXIN
      const miniappLoginRes = await miniappLogin(wxLoginRes)
      if (!miniappLoginRes) {
        if (isShowAlert) {
          handleAlertLogin(cancelUrl)
        } else {
          handleFlag = true
        }
        return false
      }
      // #endif
    } catch (error) {
      console.log(`Error: ${error}`)
      if (isShowAlert) {
        handleAlertLogin(cancelUrl)
      } else {
        handleFlag = true
      }
      return false
    }
  }

  handleFlag = true
  return true
}
