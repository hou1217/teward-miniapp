import { login, wxGetUserInfo, miniappLogin, wxLogin, setBuriedPoint } from '@/utils/service'

export const commonMixin = {
  data() {
    return {
      authVisible: false,
      canIUseGetUserProfile: false
    }
  },
  computed: {},
  onLoad() {
    if (uni.getUserProfile) {
      this.canIUseGetUserProfile = true
    }
  },
  methods: {
    /**
     * 关闭授权弹窗
     */
    onCloseAuthPopup() {
      this.authVisible = false
    },
    /** 微信授权获取用户信息后的处理
     *
     * @param {Object} e
     */
    getUserProfile(e) {
      this.handleUserInfo(e)
    },
    getUserInfo(e) {
      this.handleUserInfo(e)
    },
    handleUserInfo(e) {
      const self = this
      if (e.detail.errMsg === 'getUserInfo:fail auth deny') {
        console.log('用户拒绝授权')
        return
      }
      login().then(() => {
        if (self.pageName === 'home') {
          self.onShowClone3389({})
          self.onLoadClone3389({}, {}) // 事件埋点
          const params = {
            eventId: '00002'
          }
          setBuriedPoint(params)
        } else if (self.pageName === 'ztoopen') {
          self.reloadData()
        }
      })
      if (self.pageName === 'home' || self.pageName === 'ztoopen') {
        this.onCloseAuthPopup()
      }
    },
    /**
     * 判断用户授权
     */
    queryHandleUserAuth() {
      return new Promise((resolve, reject) => {
        const app = getApp()
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
          const des = this.queryLogin()
          resolve(des)
          return
        }
        resolve(true)
      })
    },
    queryLogin() {
      return new Promise((resolve, reject) => {
        wxGetUserInfo()
          .then(async res => {
            if (!res) {
              this.authVisible = true
              resolve(false)
              return
            }
            const resp = await this.wxLogin()
            resolve(resp)
          })
          .catch(() => {
            resolve(false)
          })
      })
    },
    wxLogin() {
      const that = this
      return new Promise((resolve, reject) => {
        wxLogin()
          .then(async res => {
            const flag = await miniappLogin(res)
            // console.log('----name:', getApp().globalData.store.getters.mobile)
            // console.log('----userInfo:', getApp().globalData.store.getters.userInfo)
            return flag
          })
          .then(res => {
            console.log('----name1:', res)
            if (!res) {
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
                    let url = '/pages/authorization/authorization'
                    if (that.pageName === 'ztoopen') {
                      const pa = that.options.scene ? `&scene=${that.options.scene}` : ''
                      url = `${url}?from=ztoopen${pa}`
                    }
                    // console.log('----url123:', url)
                    uni.navigateTo({
                      url
                    })
                  }
                }
              })
            }
            resolve(res)
          })
          .catch(() => {
            resolve(false)
          })
      })
    }
  }
}
