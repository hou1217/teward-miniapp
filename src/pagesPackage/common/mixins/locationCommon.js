export const locationCommon = {
  data() {
    return {}
  },
  methods: {
    // 获取微信地址簿、获取定位
    getAuthorizeInfo(type) {
      uni.getSetting({
        success: res => {
          const authSetting = res.authSetting
          if (
            (type === 'address' && authSetting['scope.address'] === false) ||
            (type === 'userLocation' && authSetting['scope.userLocation'] === false)
          ) {
            this.handleOpenSetting()
          } else if (type === 'address') {
            this.getChooseAddress()
          } else if (type === 'userLocation') {
            this.getChooseLocation()
          }
        },
        fail: () => {}
      })
    },

    // 重新唤起授权 必须通过 showModal 触发
    handleOpenSetting() {
      uni.showModal({
        content: '检测到您还未授权，是否去设置打开？',
        confirmText: '确认',
        cancelText: '取消',
        success: res => {
          if (res.confirm) {
            uni.openSetting({
              success() {},
              fail() {}
            })
          }
        }
      })
    },
    // 获取微信地址簿，设置选择地址信息 获取微信地址簿，设置选择地址信息
    getChooseAddress() {
      this.getWxAddress && this.getWxAddress()
    },
    // 定位选择地址(打开地图选择位置) 地标名称
    getChooseLocation() {
      this.locationAddress && this.locationAddress()
    },

    // 根据详情 解析地址
    addressAnalysis(resData) {
      api
        .addressAnalysisRegion({
          data: {
            address: resData.address
          }
        })
        .then(res => {
          // 未解析到有效数据时，会返回[null]
          if (res && res.items && !res.items[0]) {
            return
          }
          const { county, countyId, detail } = res.items[0]
          Object.assign(res.items[0], {
            district: county,
            districtId: countyId,
            address: detail
          })
          this.handleAnalysisAddress(res.items[0], resData)
        })
    }
  }
}
