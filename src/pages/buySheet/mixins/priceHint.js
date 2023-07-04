import { remindConfigurePrice } from '../../../utils/service'

export default {
  data() {
    return {
      hintSheetItem: null,
      imgUrl: '',
      imgWidth: '80',
      imgHeight: '80',
      title: '',
      content: '',
      contentType: '',
      btnList: null, // 按钮配置
      siteManagerMobile: null, // 网点电话
      telPhoneContent: null,
      reminderSiteBtn: [
        {
          name: '我知道了',
          event: 'cancel',
          first: true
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
          event: 'cancel',
          first: true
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
          event: 'contactSite',
          first: true,
          active: true
        },
        {
          name: '我知道了',
          event: 'cancel'
        }
      ]
    }
  },
  methods: {
    // 启动弹窗
    openDialog(statusCode, sheet) {
      this.hintSheetItem = sheet
      switch (statusCode) {
        case 110:
        case 111:
        case 112:
        case 114:
          this.imgUrl = ''
          this.title = ''
          this.contentType = ''
          this.content = `当前电子面单账号暂未开通自助充值权限，无法继续充值，请联系网点配置`
          this.btnList = this.reminderSiteBtn
          this.$refs.hintDialog.open()
          break
        case 113:
          this.imgUrl = ''
          this.title = ''
          this.contentType = ''
          this.content = `电子面单未实名，请实名后充值`
          this.btnList = this.realNameBtn
          this.$refs.hintDialog.open()
          break
        default:
          uni.showToast({
            title: '面单单价获取失败',
            icon: 'none',
            mask: true
          })
          break
      }
    },
    // 关闭弹窗
    cancel() {
      this.$refs.hintDialog.close()
    },
    // 去实名
    toRealName() {
      const url = this.$urls.REALNAMEPAGE
      this.cancel()
      uni.navigateTo({
        url: `${url}?siteCode=${this.hintSheetItem.siteCode}&companyId=${this.hintSheetItem.eleNo}`
      })
    },
    // 联系网点
    contactSite() {
      if (this.siteManagerMobile) {
        uni.makePhoneCall({
          phoneNumber: this.siteManagerMobile
        })
      } else {
        this.cancel()
      }
    },
    // 提醒网点
    async reminderSite() {
      const params = {
        shopName: this.hintSheetItem.shopName,
        siteCode: this.hintSheetItem.siteCode,
        electronicAccount: this.hintSheetItem.eleNo,
        customerName: this.hintSheetItem.customerName
      }
      const res = await remindConfigurePrice(params)
      if (res.status) {
        this.cancel()
        this.imgUrl = 'https://fscdn.zto.com/fs41/M01/A1/CE/CgRReWQZiHSAAo1WAAAaRsyaoEM007.png'
        this.title = '提醒成功'
        this.contentType = 'telPhone'
        this.telPhoneContent = {
          start: '已提醒网点配置，您也可以电话联系网点',
          end: '进行咨询',
          mobile: res.result.siteManagerMobile
        }
        this.btnList = this.reminderResultBtn
        this.$refs.hintDialog.open()
        this.siteManagerMobile = res.result.siteManagerMobile
      } else {
        uni.showToast({
          title: '提醒失败，请重试！',
          icon: 'none',
          mask: true
        })
      }
    }
  }
}
