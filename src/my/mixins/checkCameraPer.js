export const checkCameraMixin = {
  data() {
    return {}
  },
  computed: {},
  onLoad() {},
  methods: {
    checkCameraPer() {
      const that = this
      uni.getSetting({
        success(res) {
          const platform = uni.getSystemInfoSync()
          console.log(platform, '===========')
          if (!res.authSetting['scope.camera']) {
            that.showPermissionModal() // 显示自定义提示弹窗
          }
        },
        fail(err) {
          if (err.errMsg.includes('fail permission')) {
            // 系统级权限限制
            uni.showModal({
              title: '系统限制',
              content: '请在系统设置中启用相机权限',
              showCancel: false
            })
          } else if (err.errCode === 10022) {
            that.showPermissionModal()
          } else {
            // 通用错误处理
            uni.showToast({
              title: '功能暂时不可用',
              icon: 'none'
            })
          }
        }
      })
    },
    showPermissionModal() {
      uni.showModal({
        title: '权限提示',
        content: '相机权限未开启，是否前往设置？',
        confirmText: '设置',
        success(res) {
          if (res.confirm) {
            uni.openSetting()
          }
        }
      })
    },
    // 统一权限检查方法
    checkIOSCameraPermission() {
      return new Promise((resolve, reject) => {
        // 1. 先检查当前权限状态
        uni.getSetting({
          success: res => {
            if (res.authSetting['scope.camera'] === true) {
              resolve(true) // 已有权限
            } else {
              // 2. 尝试主动请求权限
              uni.authorize({
                scope: 'scope.camera',
                success: () => resolve(true),
                fail: err => {
                  // 3. 根据错误码判断是否永久拒绝
                  if (err.errMsg.includes('auth deny')) {
                    handlePermanentDenial() // 处理永久拒绝
                  }
                  reject(false)
                }
              })
            }
          },
          fail: () => reject(false)
        })
      })
    },

    // 处理永久拒绝场景
    handlePermanentDenial() {
      uni.showModal({
        title: '权限不可用',
        content: '请在系统设置-隐私-相机中开启权限',
        confirmText: '前往设置',
        success: res => {
          if (res.confirm) {
            // 4. 跳转系统设置（仅限iOS）
            if (uni.getSystemInfoSync().platform === 'ios') {
              const UIApplication = plus.ios.import('UIApplication')
              const NSURL = plus.ios.import('NSURL')
              const settingUrl = NSURL.URLWithString('app-settings:')
              const application = UIApplication.sharedApplication()
              application.openURL(settingUrl)
              plus.ios.deleteObject(settingUrl)
              plus.ios.deleteObject(application)
            }
          }
        }
      })
    }
  }
}
