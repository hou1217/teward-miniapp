import { remindConfigurePrice } from '../../../../../utils/service'

export default {
  data() {
    return {
      hintSheetItem: null,
      imgUrl: '',
      imgWidth: '80',
      imgHeight: '80',
      title: '',
      content: '',
      btnList: null, // 按钮配置
      reminderSiteBtn: [
        {
          name: '取消',
          event: 'cancel'
        },
        {
          name: '提醒网点配置',
          event: 'reminderSite',
          active: true
        }
      ],
      realNameBtn: [
        {
          name: '取消',
          event: 'cancel'
        },
        {
          name: '去实名',
          event: 'toRealName',
          active: true
        }
      ],
      reminderResultBtn: [
        {
          name: '联系网点',
          event: 'contact'
        },
        {
          name: '我知道了',
          event: 'cancel',
          active: true
        }
      ]
    }
  },
  methods: {
    openDialog(statusCode, sheet) {
      console.log(statusCode, sheet.eleNo, sheet.siteName, '报错')
      this.hintSheetItem = sheet
      switch (statusCode) {
        case 110:
        case 111:
        case 112:
        case 114:
          console.log('您合作的网点未配置面单单价，请联系网点配置')
          this.imgUrl = ''
          this.title = ''
          this.content = `面单“${sheet.siteName}”暂未配置面单价格，请提醒网点及时配置`
          this.btnList = this.reminderSiteBtn
          this.$refs.hintDialog.open()
          break
        case 113:
          console.log('电子面单未实名，请实名后充值')
          this.imgUrl = ''
          this.title = ''
          this.content = `面单“${sheet.eleNo}”暂未实名，无法直接充值，请先完成实名后继续充值`
          this.btnList = this.realNameBtn
          this.$refs.hintDialog.open()
          break
        default:
          uni.showToast({
            title: '报价获取失败',
            icon: 'none',
            mask: true
          })
          break
      }
    },
    cancel() {
      this.$refs.hintDialog.close()
    },
    toRealName() {
      // uni.navigateTo({
      //   url: `/pages/realName/realName?siteCode=${this.hintSheetItem.siteCode}&companyId=${this.hintSheetItem.eleNo}`
      // })
      const url = this.$urls.REALNAMEPAGE
      uni.navigateTo({
        url: `${url}?siteCode=${this.hintSheetItem.siteCode}&companyId=${this.hintSheetItem.eleNo}`
      })
    },
    async reminderSite() {
      const params = {
        shopName: this.hintSheetItem.shopName,
        siteCode: this.hintSheetItem.siteCode,
        electronicAccount: this.hintSheetItem.eleNo
      }
      const res = await remindConfigurePrice(params)
      if (res.status) {
        this.cancel()
        this.imgUrl = 'https://fscdn.zto.com/fs41/M01/A1/CE/CgRReWQZiHSAAo1WAAAaRsyaoEM007.png'
        this.title = '提醒成功'
        this.content = `成功成功成功成功成功成功成功成功`
        this.btnList = this.reminderResultBtn
        this.$refs.hintDialog.open()
        console.log('提醒成功')
      }
    }
  }
}
