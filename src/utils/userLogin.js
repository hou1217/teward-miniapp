// #ifdef H5
import { ZMemoryStore } from '@zto/zmini-sdk'
// #endif
import { wxGetUserInfo, miniappLogin, wxLogin, alipayLogin, grayApi } from '@/utils/service'
import { dto } from '@/utils/userDto.js'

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

// 将loginInfos赋值给globalData中，正常走登录态的流程
const setLoginInfosFromStorage = async params => {
  dto.setUserDto = {
    openid: params.openid,
    unionid: params.unionid,
    xToken: params.token
  }
  let grayMap = {}
  try {
    const resGrayMap = await grayApi({
      FuncNames: ['all'],
      userId: params.userId,
      userName: params.username
    }) //  获取灰度值

    if (resGrayMap.status) {
      if (resGrayMap.result && resGrayMap.result.grayMap) {
        grayMap = resGrayMap.result.grayMap
      }
    }
  } catch (error) {}
  getApp().globalData.store.dispatch('setState', {
    grayMap,
    sessionKey: '',
    openID: params.openid,
    unionID: params.unionid,
    mobile: params.mobile,
    userName: params.username,
    userId: params.userId,
    bindShopSwitch: params.bindShopSwitch,
    xToken: params.token
  })
  if (getApp().globalData) {
    getApp().globalData.supportPrinters = params.supportPrinterList
  } // 保存手机号到缓存

  let accountList = uni.getStorageSync('accountList')

  if (!accountList) {
    accountList = [params.mobile]
  } else if (accountList && accountList.indexOf(params.mobile) === -1) {
    accountList.push(params.mobile)
  }
}

// #ifdef H5
export const initUserInfoFromApp = () => {
  return new Promise(resolve => {
    console.log('initUserInfo start')
    ZMemoryStore.get('APP_USER_INFO', (data, error) => {
      console.log('initUserInfo end', data, error)
      if (!error && data) {
        const result = JSON.parse(data)
        console.log('APP_USER_INFO =>', result)
        miniappLogin(
          {},
          new Promise(resolve =>
            resolve({
              status: true,
              result
            })
          )
        )
        resolve(true)
      } else {
        resolve(false)
      }
    })
  })
}
// #endif

/**
 * showAlert: 直接提示去登陆,不去静默登录
 * cancelUrl:点击取消后跳转的页面路径
 * loginInfos,如果本地存的有loginInfos，将loginInfos赋值给globalData中，正常走登录态的流程
 */
export const handleUserLogin = async (showAlert = true, cancelUrl = null) => {
  if (!handleFlag) return
  // #ifdef H5
  const flag = await initUserInfoFromApp()
  if (flag) return true
  // #endif

  handleFlag = false
  const app = getApp()
  const loginInfos = uni.getStorageSync('loginInfos')
  if (!app.globalData.store.getters.mobile) {
    if (showAlert) {
      if (loginInfos) {
        await setLoginInfosFromStorage(loginInfos)
        handleFlag = true
        return true
      }
      handleAlertLogin(cancelUrl)
      return false
    }

    try {
      // 是否授权
      const wxUeserRes = await wxGetUserInfo()
      if (!wxUeserRes) {
        handleFlag = true
        return false
      }
      // 获取登录凭证
      const wxLoginRes = await wxLogin()
      if (!wxLoginRes) {
        handleFlag = true
        return false
      }

      // 支付宝登录
      // #ifdef MP-ALIPAY
      const alipayLoginRes = await alipayLogin(wxLoginRes)
      if (!alipayLoginRes) {
        handleFlag = true
        return false
      }

      // #endif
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
