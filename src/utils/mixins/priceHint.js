/*
 * @Descripttion:
 * @Author: huahongbo
 * @Date: 2023-10-24 10:55:25
 */
import { remindConfigurePrice } from '@/api/buySheet/buySheet'
import { getElectronicAccountDetailApi } from '@/api/scanCodeApi/scanCodeApi'
import { showTip } from '@/utils/util'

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
      salesmanMobile: null, // 业务员电话
      telPhoneContent: null,
      reminderSiteBtn: [
        {
          name: '取消',
          event: 'cancel',
          first: true
        },
        {
          name: '提醒网点配置',
          event: 'reminderSite',
          active: true
        }
      ],
      reminderSiteBtnTwo: [
        {
          name: '取消',
          event: 'cancel',
          first: true
        },
        {
          name: '提醒网点配置',
          event: 'reminderSiteTwo',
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
      ],

      showActionSheet: false,
      maskClosable: true,
      tips: '',
      itemList: [],
      color: '#9a9a9a',
      size: 26,
      isCancel: true,
      borderRadius: '20',
      isNewReminderSite: false,
      openPayTypeStatus: '',
      concelTxt: '关闭'
    }
  },
  methods: {
    // 启动弹窗
    openDialog(statusCode, sheet, isNewReminderSite = false, errorMesg = '') {
      this.hintSheetItem = sheet
      this.isNewReminderSite = isNewReminderSite
      this.concelTxt = [10003, 10004].includes(statusCode) ? '我知道了' : '关闭'
      switch (statusCode) {
        case 110:
        case 111:
        case 112:
        case 114:
        case 10000:
          this.showReminderSite(statusCode)
          break
        case 113:
          // this.imgUrl = ''
          // this.title = ''
          // this.contentType = ''
          // this.content = `电子面单未实名，请实名后充值`
          // this.btnList = this.realNameBtn
          // this.$refs.hintDialog.open()
          this.goRealNameTips()
          break
        case 116:
          this.showVertifyPhone()
          break
        case 119:
          this.noSheetBindMobile()
          break
        case 130: // 网点判断是不是市场部客户，如果是且能在经络查询到生效的合同主体，允许用户充值，如果查询不到合同主体，弹窗提示：合同状态异常，请联系市场部处理。
          this.showPhoneSite(130)
          break
        case 210: // 业务员未设置报价
          this.showReminderSaleman(210)
          break
        case 10001:
          this.showReminderSaleman(10001)
          break
        case 214: // 业务员未维护收款账号
          this.showReminderSaleman(214)
          break
        case 10003:
        case 10004:
          this.showReminderSite(statusCode)
          break
        default:
          {
            const msg = errorMesg || '面单单价获取失败'
            showTip(msg, '', 2000)
          }
          break
      }
    },
    async showVertifyPhone() {
      if (this.isNewReminderSite) {
        const res = await this.newConnectSitePhone(this.hintSheetItem)
        // console.log('----res:', res)
        if (res) {
          this.hintSheetItem = {
            ...this.hintSheetItem,
            mobilePhone: res.mobilePhone
          }
        }
      }
      this.$refs.mobilePopup && this.$refs.mobilePopup.open()
    },
    showReminderSiteTwo() {
      this.content = `面单“${this.hintSheetItem.eleNo ||
        ''}”网点没有维护支付宝收款信息，不可批量充值，请提醒网点配置，或电话联系网点配置。`
      this.btnList = this.reminderSiteBtnTwo
      this.$refs.hintDialog.open()
    },
    async showReminderSite(statusCode) {
      if (this.isNewReminderSite) {
        const res = await this.newConnectSitePhone(this.hintSheetItem)
        this.hintSheetItem.reminded = res.reminded
        this.hintSheetItem.siteFillAmountReminded = res.siteFillAmountReminded || false
        this.hintSheetItem.siteOpenHeadquartersAliWalletReminded = res.siteOpenHeadquartersAliWalletReminded || false

        const itemList = [
          {
            text: '拨打网点电话',
            color: '#006aff',
            fontWeight: 600
          }
        ]
        if (
          (statusCode !== 10003 && this.hintSheetItem.reminded) ||
          (statusCode === 10003 && this.hintSheetItem.siteFillAmountReminded) ||
          (statusCode === 10004 && this.hintSheetItem.siteOpenHeadquartersAliWalletReminded)
        ) {
          itemList.unshift({
            text: '已提醒网点，预计24小时回复',
            color: '#C2C4C8',
            fontWeight: 600
          })
        } else if (statusCode === 10003) {
          itemList.unshift({
            text: '提醒网点补充库存',
            color: '#006aff',
            fontWeight: 600
          })
        } else if (statusCode === 10004) {
          itemList.unshift({
            text: '提醒网点开通',
            color: '#006aff',
            fontWeight: 600
          })
        } else {
          itemList.unshift({
            text: '提醒网点配置',
            color: '#006aff',
            fontWeight: 600
          })
        }

        const maskClosable = true
        let tips = `面单“${this.hintSheetItem.eleNo}”网点暂未配置面单价格，请提醒网点及时配置，或电话联系网点配置`
        if (statusCode === 114) {
          tips = `面单“${this.hintSheetItem.eleNo}”网点未配置收款账户，请提醒网点及时配置，或电话联系网点配置`
        } else if (statusCode === 10000) {
          tips = `面单${this.hintSheetItem.eleNo ||
            ''}网点没有维护支付宝收款信息，不可批量充值，请提醒网点配置，或电话联系网点配置。`
        }
        if (statusCode === 10003) {
          tips = '网点面单余额不足，无法充值，请调整充值数量或联系网点补充库存后再充值'
        } else if (statusCode === 10004) {
          tips = '所选面单收款账号未开通钱包，当前支付方式不可用，请联系网点配置后使用'
        }

        const color = '#1F2835'
        const size = 28
        const isCancel = true
        setTimeout(() => {
          this.showActionSheet = true
          this.itemList = itemList
          this.maskClosable = maskClosable
          this.tips = tips
          this.color = color
          this.size = size
          this.isCancel = isCancel
        }, 0)
      } else {
        this.imgUrl = ''
        this.title = ''
        this.contentType = ''
        this.content = `当前电子面单账号暂未开通自助充值权限，无法继续充值，请联系网点配置`
        this.btnList = this.reminderSiteBtn
        this.$refs.hintDialog.open()
      }
    },
    // 合同状态异常，请联系市场部处理
    showPhoneSite(errorCode) {
      uni.showModal({
        title: '合同状态异常',
        content: '当前电子面单账号合同状态异常，无法继续充值，请联系合作的市场部咨询处理',
        confirmText: '我知道了',
        confirmColor: '#006aff',
        showCancel: false,
        success(res) {}
      })
    },
    // 提醒业务员
    async showReminderSaleman(errorCode) {
      if (this.isNewReminderSite) {
        const itemList = [
          {
            text: '拨打业务员电话',
            color: '#006aff',
            fontWeight: 600,
            isSaleman: true,
            btnType: 'CALL_SALEMAN'
          }
        ]
        const res = await this.newConnectSitePhone(this.hintSheetItem)
        if (errorCode === 210 || errorCode === 10001) {
          this.hintSheetItem.salesmanReminded = res.salesmanReminded
          if (this.hintSheetItem.salesmanReminded) {
            itemList.unshift({
              text: '已提醒业务员，预计24小时回复',
              color: '#C2C4C8',
              fontWeight: 600,
              isSaleman: true,
              btnType: 'HASREMIN'
            })
          } else {
            itemList.unshift({
              text: '提醒业务员配置',
              color: '#006aff',
              fontWeight: 600,
              isSaleman: true,
              btnType: 'REMIN'
            })
          }
        }

        const maskClosable = true
        let tips = `面单“${this.hintSheetItem.eleNo}”业务员未配置报价，请提醒业务员及时配置，或电话联系业务员配置`
        if (errorCode === 214) {
          tips = `面单“${this.hintSheetItem.eleNo}”业务员未配置收款账户，请电话联系业务员配置`
        } else if (errorCode === 10001) {
          tips = `面单${this.hintSheetItem.eleNo ||
            ''}业务员没有维护支付宝收款信息，不可批量充值，请提醒业务员配置，或电话联系业务员配置`
        }
        const color = '#1F2835'
        const size = 28
        const isCancel = true
        setTimeout(() => {
          this.showActionSheet = true
          this.itemList = itemList
          this.maskClosable = maskClosable
          this.tips = tips
          this.color = color
          this.size = size
          this.isCancel = isCancel
        }, 0)
      } else {
        this.imgUrl = ''
        this.title = ''
        this.contentType = ''
        this.content = `当前电子面单账号暂未开通自助充值权限，无法继续充值，请联系网点配置`
        this.btnList = this.reminderSiteBtn
        this.$refs.hintDialog.open()
      }
    },

    noSheetBindMobile() {
      const that = this
      uni.showModal({
        title: '暂无法充值',
        content: '当前面单暂未绑定手机号，无法继续充值。若要继续请先联系网点配置当前面单的手机号',
        confirmColor: '#006aff',
        confirmText: '联系网点',
        cancelText: '取消',
        cancelColor: '#1F2835',
        success: async res => {
          if (res.confirm) {
            await that.newConnectSitePhone(that.hintSheetItem)
            that.contactSite()
          }
        }
      })
    },
    closeActionSheet() {
      this.isHasAlertIng = false
      this.showActionSheet = false
    },
    itemClick(e) {
      const that = this
      const index = e.index
      const itemBtn = this.itemList[index]
      console.log('---itemClick:', itemBtn)
      if (itemBtn.isSaleman) {
        if (itemBtn.btnType === 'HASREMIN') {
          that.closeActionSheet()
        } else if (itemBtn.btnType === 'REMIN') {
          that.newReminderSite(2)
        } else if (itemBtn.btnType === 'CALL_SALEMAN') {
          that.closeActionSheet()
          that.contactSaleman()
        }
      } else if (index === 0) {
        // console.log('----this.hintSheetItem:', this.hintSheetItem)
        if (this.hintSheetItem.reminded) {
          that.closeActionSheet()
        } else {
          that.newReminderSite(1)
        }
      } else if (index === 1) {
        that.closeActionSheet()
        that.contactSite()
      }
    },
    // 提醒网点配置报价，获取网点电话
    async newReminderSite(remindType) {
      const params = {
        remindType,
        shopName: this.hintSheetItem.shopName,
        siteCode: this.hintSheetItem.siteCode,
        electronicAccount: this.hintSheetItem.eleNo,
        customerName: this.hintSheetItem.customerName
      }
      const res = await remindConfigurePrice(params)
      if (res.status && res.result) {
        this.siteManagerMobile = res.result.siteManagerMobile || ''
        this.salesmanMobile = res.result.salesmanMobile || ''
        this.closeActionSheet()
        let tips = `已提醒网点配置，网点联系电话${this.siteManagerMobile}`
        if (remindType === 2) tips = `已提醒业务员配置，业务员联系电话${this.salesmanMobile}`
        if (remindType === 5) tips = `已提醒网点开通，网点联系电话${this.siteManagerMobile}`
        showTip(tips, '', 2000)
      } else {
        showTip(res.message || '网络异常，请稍后重试', '', 2000)
      }
    },
    // 联系网点电话
    newConnectSitePhone(item) {
      const that = this
      return new Promise((resolve, reject) => {
        getElectronicAccountDetailApi({
          sheetAccount: item.eleNo,
          siteCode: item.siteCode
        })
          .then(res => {
            if (res.status && res.result) {
              that.siteManagerMobile = res.result.siteManagerMobile || ''
              that.salesmanMobile = res.result.salesmanMobile || ''
              resolve(res.result)
              return
            }
            that.siteManagerMobile = ''
            that.salesmanMobile = ''
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
            resolve(false)
          })
          .catch(err => {
            that.siteManagerMobile = ''
            that.salesmanMobile = ''
            showTip(err.message || '网络异常，请稍后重试', '', 2000)
            resolve(false)
          })
      })
    },
    // 关闭弹窗
    cancel() {
      this.$refs.hintDialog && this.$refs.hintDialog.close()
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
    // 联系业务员
    contactSaleman() {
      if (this.salesmanMobile) {
        uni.makePhoneCall({
          phoneNumber: this.salesmanMobile
        })
      } else {
        this.cancel()
      }
    },
    // 提醒网点
    async reminderSiteTwo() {
      const params = {
        shopName: this.hintSheetItem.shopName,
        siteCode: this.hintSheetItem.siteCode,
        electronicAccount: this.hintSheetItem.eleNo,
        customerName: this.hintSheetItem.customerName
      }
      const res = await remindConfigurePrice(params)
      if (res.status && res.result) {
        this.cancel()
        const tips = `已提醒网点配置，网点联系电话${res.result.siteManagerMobile || ''}`
        showTip(tips, '', 2000)
      } else {
        uni.showToast({
          title: res.message || '提醒失败，请重试！',
          icon: 'none',
          mask: true
        })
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
    },
    getPlatformLogo(e) {
      let platformLogo = ''
      switch (Number(e)) {
        case 1:
          // 中通线下
          platformLogo = 'https://fscdn.zto.com/fs41/M06/16/86/CgRReWU4fbeAUcK0AABI63AxZUM552.png'
          break
        case 2:
          // 淘宝
          platformLogo = 'https://fscdn.zto.com/fs41/M0A/A7/E8/CgRRbWU4fbeAZ0tGAAB8Iehfw9A552.png'
          break
        case 3:
          // 京东
          platformLogo = 'https://fscdn.zto.com/fs41/M09/A7/E8/CgRRbWU4fYuACHQ9AABbQTmHNRU776.png'
          break
        case 4:
          // 协议快递员
          platformLogo = 'https://fscdn.zto.com/fs41/M08/16/85/CgRReWU4fYuAIjXNAABdX6cNw4Y462.png'
          break
        case 5:
          // 拼多多
          platformLogo = 'https://fscdn.zto.com/fs41/M07/16/85/CgRReWU4fYuAAaDnAAC5QGNcj_g062.png'
          break
        case 6:
          // 抖音
          platformLogo = 'https://fscdn.zto.com/fs41/M05/16/85/CgRReWU4fYqAOe2OAABoyxFppgQ144.png'
          break
        case 7:
          // 快手
          platformLogo = 'https://fscdn.zto.com/fs41/M06/16/85/CgRReWU4fYuAT7QuAAB3jYaSO8o082.png'
          break
        case 8:
          // 视频号
          platformLogo = 'https://fscdn.zto.com/fs41/M0B/A7/E8/CgRRbWU4fYuANAVHAAB4ILHAvpo647.png'
          break
        case 9:
          // 小红书
          platformLogo = 'https://fscdn.zto.com/fs41/M01/DE/E2/CgRReWb1g7iAErDaAAAfjBEGYvg684.png'
          break
        case 74:
          // 星联
          platformLogo = 'https://fscdn.zto.com/fs41/M00/A7/E8/CgRRbWU4fYuAY5bMAADrLipIlS4016.png'
          break
      }
      return platformLogo
    },

    itemPayTypeClick(e) {
      const that = this
      const index = e.index
      if (this.openPayTypeStatus === 'siteNoAccount') {
        if (index === 0) {
          if (this.hintSheetItem.reminded) {
            that.closeActionSheet()
          } else {
            that.newReminderSite(1)
          }
        } else if (index === 1) {
          that.closeActionSheet()
          that.contactSite()
        }
      } else if (this.openPayTypeStatus === 'salesmanNoAccount') {
        if (index === 0) {
          if (this.hintSheetItem.salesmanReminded) {
            that.closeActionSheet()
          } else {
            that.newReminderSite(2)
          }
        } else if (index === 1) {
          that.closeActionSheet()
          that.contactSaleman()
        }
      } else {
        that.isHasAlertIng = false
        if (this.hintSheetItem.statusCode === 10003) {
          if (index === 0) {
            if (this.hintSheetItem.siteFillAmountReminded) {
              that.closeActionSheet()
            } else {
              that.newReminderSite(3)
            }
          } else if (index === 1) {
            that.closeActionSheet()
            that.contactSite()
          }
        } else if (this.hintSheetItem.statusCode === 10004) {
          if (index === 0) {
            if (this.hintSheetItem.siteOpenHeadquartersAliWalletReminded) {
              that.closeActionSheet()
            } else {
              that.newReminderSite(5)
            }
          } else if (index === 1) {
            that.closeActionSheet()
            that.contactSite()
          }
        }
      }
    },
    async openPayTypeDialog(item) {
      this.hintSheetItem = item
      this.isNewReminderSite = true
      const res = await this.newConnectSitePhone(this.hintSheetItem)
      this.hintSheetItem.reminded = res.reminded
      this.hintSheetItem.salesmanReminded = res.salesmanReminded
      const status = item.status
      this.openPayTypeStatus = status
      const maskClosable = true
      switch (status) {
        case 'siteNoAccount':
          {
            const itemList = [
              {
                text: '拨打网点电话',
                color: '#006aff',
                fontWeight: 600
              }
            ]
            if (this.hintSheetItem.reminded) {
              itemList.unshift({
                text: '已提醒网点，预计24小时回复',
                color: '#C2C4C8',
                fontWeight: 600
              })
            } else {
              itemList.unshift({
                text: '提醒网点配置',
                color: '#006aff',
                fontWeight: 600
              })
            }
            const color = '#1F2835'
            const size = 28
            const isCancel = true
            setTimeout(() => {
              this.showActionSheet = true
              this.itemList = itemList
              this.maskClosable = maskClosable
              this.tips = item.tip
              this.color = color
              this.size = size
              this.isCancel = isCancel
            }, 0)
          }
          break
        case 'salesmanNoAccount':
          {
            const itemList = [
              {
                text: '拨打业务员电话',
                color: '#006aff',
                fontWeight: 600
              }
            ]
            if (this.hintSheetItem.salesmanReminded) {
              itemList.unshift({
                text: '已提醒业务员，预计24小时回复',
                color: '#C2C4C8',
                fontWeight: 600
              })
            } else {
              itemList.unshift({
                text: '提醒业务员配置',
                color: '#006aff',
                fontWeight: 600
              })
            }
            const color = '#1F2835'
            const size = 28
            const isCancel = true
            setTimeout(() => {
              this.showActionSheet = true
              this.itemList = itemList
              this.maskClosable = maskClosable
              this.tips = item.tip
              this.color = color
              this.size = size
              this.isCancel = isCancel
            }, 0)
          }
          break

        default:
          break
      }
    },
    goRealNameTips() {
      uni.showModal({
        title: '面单未实名',
        content: '当前面单没有实名，请联系网点进行实名后充值',
        showCancel: false,
        confirmColor: '#0659EE',
        cancelText: '我知道了',
        success(res) {
          if (res.confirm) {
          }
        }
      })
    }
  }
}
