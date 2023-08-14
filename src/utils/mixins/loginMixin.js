import { wxGetUserInfo, miniappLogin, wxLogin } from '@/utils/service'

const app = getApp()
export const loginMixin = {
  data() {
    return {}
  },
  computed: {},
  onShow() {},
  methods: {
    /**
     * isShowAlert: 静默登录不需要提示去登陆
     */
    async handleUserLogin(isShowAlert = true) {
      if (!app.globalData.store.getters.mobile) {
        try {
          // 是否授权
          const wxUeserRes = await wxGetUserInfo()
          if (!wxUeserRes) {
            if (isShowAlert) this.handleAlertLogin()
            return false
          }
          // 获取登录凭证
          const wxLoginRes = await wxLogin()
          if (!wxLoginRes) {
            if (isShowAlert) this.handleAlertLogin()
            return false
          }
          // 静默登录获取用户信息
          const miniappLoginRes = await miniappLogin(wxLoginRes)
          if (!miniappLoginRes) {
            if (isShowAlert) this.handleAlertLogin()
            return false
          }
          return true
        } catch (error) {
          console.log(`Error: ${error}`)
          if (isShowAlert) this.handleAlertLogin()
          return false
        }
      }

      return true
    },

    handleAlertLogin() {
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
  }
}
