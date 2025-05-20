export const cameraPermissionMixin = {
  data() {
    return {
      isPermanentDenial: false // 是否永久拒绝
    }
  },
  methods: {
    // 主入口方法
    async checkCameraPermission() {
      try {
        const platform = uni.getSystemInfoSync().platform
        const hasPermission = await this.checkPermissionStatus()

        if (!hasPermission) {
          if (this.isPermanentDenial) {
            this.showSystemSettingGuide(platform)
          } else {
            this.requestCameraPermission(platform)
          }
          return false
        }
        return true
      } catch (err) {
        this.handlePermissionError(err)
        return false
      }
    },

    // 检查权限状态
    checkPermissionStatus() {
      return new Promise((resolve, reject) => {
        uni.getSetting({
          success: res => resolve(!!res.authSetting['scope.camera']),
          fail: reject
        })
      })
    },

    // 主动请求权限
    requestCameraPermission(platform) {
      return new Promise((resolve, reject) => {
        uni.authorize({
          scope: 'scope.camera',
          success: () => resolve(true),
          fail: err => {
            // iOS处理永久拒绝
            if (platform === 'ios' && err.errMsg.includes('auth deny')) {
              this.isPermanentDenial = true
            }
            reject(err)
          }
        })
      })
    },

    // 错误处理
    handlePermissionError(err) {
      console.error('权限错误:', err)
      const platform = uni.getSystemInfoSync().platform

      // 微信小程序错误码处理
      if (err.errCode === 10022 || err.errMsg.includes('auth deny')) {
        this.showSystemSettingGuide(platform)
      } else {
        uni.showToast({
          title: '相机功能不可用',
          icon: 'none'
        })
      }
    },

    // 显示系统设置引导
    showSystemSettingGuide(platform) {
      const contentMap = {
        ios: '请在“设置-隐私-相机”中开启权限',
        android: '请在系统设置中开启相机权限',
        'mp-weixin': '请在小程序设置中允许使用相机'
      }

      uni.showModal({
        title: '权限提示',
        content: contentMap[platform] || contentMap.android,
        confirmText: '前往设置',
        success: res => {
          if (res.confirm) this.openSystemSettings(platform)
        }
      })
    },

    // 打开系统设置
    openSystemSettings(platform) {
      // 处理各平台差异
      switch (platform) {
        case 'ios':
          this.openIOSSettings()
          break
        case 'android':
          this.openAndroidSettings()
          break
        default:
          uni.openSetting()
      }
    },

    // iOS打开设置（原生方式）
    openIOSSettings() {
      try {
        const UIApplication = plus.ios.import('UIApplication')
        const NSURL = plus.ios.import('NSURL')
        const settingUrl = NSURL.URLWithString('app-settings:')
        const application = UIApplication.sharedApplication()
        application.openURL(settingUrl)
        plus.ios.deleteObject(settingUrl)
        plus.ios.deleteObject(application)
      } catch (e) {
        uni.openSetting()
      }
    },

    // Android打开设置
    openAndroidSettings() {
      try {
        const Settings = plus.android.import('android.provider.Settings')
        const Intent = plus.android.import('android.content.Intent')
        const mainActivity = plus.android.runtimeMainActivity()

        const intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS)
        intent.setData(plus.android.invoke('Uri', 'parse', `package:${plus.android.getPackageName()}`))
        mainActivity.startActivity(intent)
      } catch (e) {
        uni.openSetting()
      }
    }
  }
}
