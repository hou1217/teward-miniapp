<template>
  <div>
    <send-popup
      ref="popup"
      class="print-pop"
      :title="isGetMail ? '获取面单' : isCourier ? '提交快递员' : '打印面单'"
      :isSafeArea="isSafeArea"
      :showClose="true"
      :isMh="true"
      :hasTitleLine="true"
      @close="close"
    >
      <template slot="content">
        <view class="content">
          <scroll-view scroll-y="true" class="form">
            <view
              v-if="!isRepeat && !(printData.length === 1 && printData[0].billCode && !isCourier)"
              class="column"
              @tap="goSelectSheet"
            >
              <view class="column-left">{{ isCourier ? '业务员' : '电子面单' }}</view>
              <view class="column-text" :class="{ 'has-select': selectSheet }">
                {{
                  selectSheet
                    ? `${selectSheet.expressName}${selectSheet.siteName || selectSheet.shopName ? '-' : ''}${
                        selectSheet.siteName || selectSheet.shopName ? selectSheet.siteName || selectSheet.shopName : ''
                      }-${selectSheet.electronicAccount || selectSheet.vendorCode}`
                    : isCourier
                    ? '请选择业务员'
                    : '请选择电子面单'
                }}
              </view>
              <view class="column-right has-content">
                <p class="right-text">{{ electronicCount }}</p>
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view v-if="isOnline" class="column" @tap="goSelectAddress">
              <view class="column-left">发件地址</view>
              <view class="column-text" :class="{ 'has-select': selectAddress }">
                {{
                  selectAddress
                    ? `${selectAddress.senderProvince}${selectAddress.senderCity}${selectAddress.senderCountry}${selectAddress.senderAddr}`
                    : '请选择发件地址'
                }}
              </view>
              <view v-if="sendList.length > 1" class="column-right">
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view
              v-if="!isRepeat && !(!isBatchPrint && printData[0].billCode) && sheetAllIncrement.length > 0"
              class="column"
              @tap="goIncrement"
            >
              <view class="column-left">增值服务</view>
              <view class="column-text" :class="{ 'has-select': selectIncrements }">
                {{ selectIncrements ? getObjectInfo : '请选择增值服务' }}
              </view>
              <view class="column-right">
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view v-if="!isGetMail && !isCourier" class="column" @tap="printSelect">
              <view class="column-left">打印机</view>
              <view class="column-text" :class="{ 'has-select': state.userLastPrinter }">
                {{
                  state.userLastPrinter
                    ? (state.userLastPrinter.flag === 0 ? '蓝' : '云') + ' ' + state.userLastPrinter.deviceLabel
                    : '请选择打印机'
                }}
              </view>
              <view class="column-right has-content">
                <view class="right-text" :class="{ 'dis-connect': !state.connectedPrinter }">
                  <view class="point" :class="{ 'dis-connect-point': !state.connectedPrinter }"></view
                  >{{ state.connectedPrinter ? '已连接' : '去连接' }}
                </view>
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view v-if="!isGetMail && !isCourier" class="column" @tap="goTemplate">
              <view class="column-left">打印模板</view>
              <view class="column-text" :class="{ 'has-select': state.printTemplate }">
                {{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}
              </view>
              <view class="column-right">
                <image
                  class="right-icon"
                  mode="aspectFit"
                  src="https://fscdn.zto.com/fs21/M01/AC/8C/CgRRhWOGx0WAKcgwAAACZt_HDYE216.png"
                ></image>
              </view>
            </view>
            <view v-if="!isGetMail && !isCourier" class="column wrap">
              <view class="column-left">隐私服务</view>
              <view class="column-select-list">
                <view
                  v-for="item in privateList"
                  :key="item.value"
                  class="select-col"
                  :class="{ select: item.checked }"
                  @tap="selectPrivacy(item)"
                >
                  {{ item.label }}
                  <view v-if="item.checked" class="gou"></view>
                </view>
              </view>
            </view>
          </scroll-view>
          <view class="content-space"></view>
          <view class="content-btn-list">
            <view v-for="(item, index) in btnList" :key="index" class="btn" @tap="triggerEvent(item)">
              <text class="btn-txt">{{ item.name }}</text>
            </view>
          </view>
        </view>
      </template>
    </send-popup>
    <select-sheet-pop
      v-if="selectSheetPopVisible"
      ref="selectSheetPop"
      :print-data="printData"
      :isCourier="isCourier"
      @change="changeSheet"
      @close="closeSheetPop"
    ></select-sheet-pop>
    <select-address-pop
      v-if="selectAddressPopVisible"
      ref="selectAddressPop"
      :send-list="sendList"
      :select-index="selectAddressIndex"
      @change="changeAddress"
      @close="closeAddressPop"
    ></select-address-pop>
  </div>
</template>

<script>
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
import printOrder from '@/service/print'
import selectSheetPop from '@/components/print-pop/select-sheet-pop.vue'
import selectAddressPop from '@/components/print-pop/select-address-pop.vue'
import {
  queryShopElectronicAccountSendAddressApi,
  queryEleNoForPrintApi,
  getBillCodeAheadApi,
  queryServiceForPrintApi,
  bluetoothPrintApi,
  bluetoothRePrintApi,
  cloudPrintApi,
  cloudPrintRePrintApi
} from '@/api/print/print'
import { E_ORDER_TYPE, SERVICE_TYPE } from '@/constants/constants'
import { checkPrintOrderMini, getCustomerUserInfo, getStaffInfoByCode, zztOrderNumberBat } from '@/utils/service'
import utils from '@/utils/util'
import { BleUtil } from '@/service/blePrinter'

const bleUtil = new BleUtil()
const app = getApp()
export default {
  components: {
    selectSheetPop,
    selectAddressPop
  },
  mixins: [safeStateMixin, printOrder],
  props: {
    pro: {
      type: String,
      default: ''
    },
    btnList: {
      type: Array,
      default: () => []
    },
    numChecked: {
      type: [String, Number],
      default: ''
    },
    totalSheetCount: {
      type: [String, Number],
      default: ''
    },
    printData: {
      type: Array,
      default: () => []
    },
    selectIncrement: {
      type: Array,
      default: () => []
    },
    isRepeat: {
      type: Boolean,
      default: false
    },
    isBatchPrint: {
      type: Boolean,
      default: false
    },
    isGetMail: {
      type: Boolean,
      default: false
    },
    isCourier: {
      type: Boolean,
      default: false
    },
    isSafeArea: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      selectAddressPopVisible: false,
      selectAddressIndex: 0,
      selectIncrements: [],
      sheetAllIncrement: [],
      orderIncrementInfos: [],
      sendList: [],
      selectSheetPopVisible: false,
      title: '打印面单',
      selectSheet: null,
      selectAddress: null,
      privateList: [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ]
    }
  },
  computed: {
    getObjectInfo() {
      if (!this.selectIncrements) return ''
      let str = ''
      this.selectIncrements
        .filter(i => i.isChecked)
        .forEach(item => {
          if (item.serviceType === SERVICE_TYPE.DAI_SHOU) {
            str += `代收${item.inputMoney}元 `
          } else if (item.serviceType === SERVICE_TYPE.DAO_FU) {
            str += `到付${item.inputMoney}元 `
          } else if (item.serviceType === SERVICE_TYPE.BAO_JIA) {
            str += `保价${item.inputMoney}元 `
          } else {
            str += `${item.serviceName} `
          }
        })
      console.log('getObjectInfo===', str)
      return str
    },
    state() {
      console.log('app.globalData.store.getters', app.globalData.store.getters)
      return app.globalData.store.getters || {}
    },
    isOnline() {
      if (!this.selectSheet) return false
      if (!this.selectSheet.platformType) return false
      return ![E_ORDER_TYPE.PROTOCAL, E_ORDER_TYPE.NORMAL].includes(this.selectSheet.platformType)
    },
    electronicCount() {
      console.log('electronicCount======', this.selectSheet)
      if (!this.selectSheet) return
      const segmentInfo = this.selectSheet.segmentInfos?.find(i => i.sheetType === 'NORMAL')
      if (!this.selectSheet) return ''
      if (this.selectSheet.shareFrom === 2) return '无限额'
      if (
        this.selectSheet.shareFrom !== 2 &&
        (this.selectSheet.platformType === 2 || this.selectSheet.platformType === 5)
      )
        return segmentInfo?.sheetAmount ? `余${segmentInfo?.sheetAmount}` : '-'
      if (this.selectSheet.shareFrom !== 2 && this.selectSheet.platformType === 1)
        return segmentInfo?.sheetAmount ? `余${segmentInfo?.sheetAmount}` : '-'
      if (this.selectSheet.shareFrom !== 2 && this.selectSheet.platformType === 4) {
        if (this.selectSheet.dayLimitCount === -1) {
          return '无限额'
        }
        return this.selectSheet.dayAvailableCount ? `余${this.selectSheet.dayAvailableCount}` : 0
      }
      return ''
    }
  },
  watch: {
    selectIncrement: {
      handler(newValue, oldValue) {
        console.log('watch selectIncrement=================', newValue)
        this.selectIncrements = newValue
      },
      immediate: true
    }
  },
  onLoad() {},
  mounted() {
    this.open()
  },
  methods: {
    queryServiceForPrint() {
      if (!this.selectSheet) return []
      queryServiceForPrintApi({
        shareFrom: this.selectSheet.shareFrom,
        vendorCode: this.selectSheet.vendorCode,
        shopId: this.selectSheet.shopId,
        platformType: this.selectSheet.platformType,
        expressNo: this.selectSheet.expressNo,
        siteCode: this.selectSheet.siteCode,
        electronicAccount: this.selectSheet.electronicAccount,
        platformId: 'LocalStoreApp'
      })
        .then(res => {
          if (res.status) {
            const result = res.result || []
            const sheetAllIncrement = []
            console.log('queryServiceForPrint this.selectIncrements====', this.selectIncrements)
            result.forEach(item => {
              // eslint-disable-next-line no-unused-expressions
              this.selectIncrements?.forEach(i => {
                if (i.serviceType === item.serviceType) {
                  if ([SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.DAO_FU, SERVICE_TYPE.BAO_JIA].includes(item.serviceType)) {
                    item.inputMoney = i.inputMoney
                  }
                  item.isChecked = i.isChecked
                }
              })
              sheetAllIncrement.push(item)
            })
            this.sheetAllIncrement = [...sheetAllIncrement]
            this.setDefault()
          } else {
            if (!this.isOnline) {
              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            }
          }
        })
        .finally(() => {
          uni.hideLoading({
            noConflict: true
          })
        })
    },
    async getSheet() {
      uni.showLoading()
      const ids = []
      this.printData.forEach(item => {
        ids.push(item.kdgjOrderId)
      })
      if (!this.isCourier) {
        const resCheck = await checkPrintOrderMini({
          orderList: JSON.stringify(ids)
        })
        if (!resCheck.status) {
          uni.hideLoading()
          uni.showModal({
            title: '提示',
            content: resCheck.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
          return
        }
      }
      console.log('this.isCourier===', this.isCourier)
      queryEleNoForPrintApi({
        current: 1,
        pageSize: 10,
        platformType: this.isCourier ? 4 : null,
        excludeShare: this.isCourier,
        platformId: 'LocalStoreApp'
      })
        .then(res => {
          if (res.status) {
            if (res.list && res.list.length > 0) {
              if (res.list[0].habbit === 1) {
                this.selectSheet = res.list[0]
              }
              this.queryServiceForPrint()
              console.log('isOnline================', this.isOnline)
              if (this.isOnline) {
                this.loadSenders()
              }
            } else {
              this.close()
              if (this.isCourier) {
                uni.showModal({
                  title: '提示',
                  content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
                  confirmText: '新增网点',
                  cancelText: '添快递员',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    if (res.confirm) {
                      uni.navigateTo({
                        url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
                      })
                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: `/pagesPackage/staffList/staffList`
                      })
                    }
                  }
                })
              } else {
                uni.showModal({
                  title: '提示',
                  content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
                  confirmText: '操作指南',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    if (res.confirm) {
                      uni.navigateTo({
                        url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                      })
                    }
                  }
                })
              }
              this.selectSheet = null
            }
          } else {
            this.selectSheet = null
          }
        })
        .finally(() => {
          uni.hideLoading()
        })
    },
    goIncrement() {
      const plateIds = this.printData.map(item => item.platformId)
      const platId = Array.from(new Set(plateIds))
      const increment = JSON.stringify(this.selectIncrements)
      const selectSheet = JSON.stringify(this.selectSheet)
      uni.navigateTo({
        url: `/my/orderIncrement/orderIncrement?platId=${JSON.stringify(platId)}&isBatch=${JSON.stringify(
          this.isBatchPrint
        )}&increment=${increment}&selectSheet=${selectSheet}`
      })
    },
    async loadSenders() {
      console.log('this.selectSheet', this.selectSheet)
      if (!this.selectSheet) return
      if (![E_ORDER_TYPE.PROTOCAL, E_ORDER_TYPE.NORMAL].includes(this.selectSheet.platformType)) {
        const params = {
          electronicAccount: this.selectSheet.electronicAccount,
          vendorCode: this.selectSheet.vendorCode,
          expressNo: this.selectSheet.expressNo,
          shopId: this.selectSheet.shopId,
          siteCode: this.selectSheet.siteCode,
          userId: this.selectSheet.userId
        }
        try {
          const res = await queryShopElectronicAccountSendAddressApi(params)
          console.log('queryShopElectronicAccountSendAddressApi====', res)
          if (!res.status) {
            uni.showModal({
              title: '提示',
              content: res.message,
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
            this.sendList = []
            this.selectAddressIndex = 0
            this.selectAddress = null
            app.globalData.store.dispatch('setState', { selectAddress: null })
            uni.setStorageSync('selectAddress', null)
            return
          }
          const list = res.result ? res.result.senderAddressList || [] : []
          this.sendList = list.map(item => {
            return {
              id: item.addressId,
              // isDefault: 0,
              // senderName: item.name,
              // senderMobilePhone: item.phone,
              senderProvince: item.provinceName,
              senderCity: item.cityName,
              senderCountry: item.districtName,
              senderAddr: item.detailAddress
            }
          })
          this.selectAddressIndex = 0
          this.selectAddress = this.sendList[0]
          console.log('this.sendList', this.sendList)
          // this.sendList = res.list || []
        } catch (e) {
          console.log('queryShopElectronicAccountSendAddressApi catch====', e)
        }
      } else {
        this.sendList = []
        this.selectAddressIndex = 0
        this.selectAddress = null
        app.globalData.store.dispatch('setState', { selectAddress: null })
        uni.setStorageSync('selectAddress', null)
      }
    },
    goSelectAddress() {
      if (this.sendList.length > 1) this.selectAddressPopVisible = true
    },
    closeAddressPop() {
      this.selectAddressPopVisible = false
    },
    changeAddress(index) {
      this.selectAddressIndex = index
      this.selectAddress = this.sendList[index]
      app.globalData.store.dispatch('setState', { selectAddress: this.selectAddress })
      uni.setStorageSync('selectAddress', this.selectAddress)
    },
    closeSheetPop() {
      this.selectSheetPopVisible = false
    },
    changeSheet(sheet) {
      this.selectSheet = sheet
      if (this.isOnline) {
        this.loadSenders()
      }
      this.queryServiceForPrint()
      // this.selectIncrements = null
      app.globalData.store.dispatch('setState', { selectIncrement: null })
      uni.setStorageSync('selectIncrement', null)
      console.log('this.selectSheet ======', this.selectSheet)
    },
    goSelectSheet() {
      this.selectSheetPopVisible = true
    },
    selectPrivacy(item) {
      const check = !item.checked
      this.$nextTick(() => {
        this.$set(item, 'checked', check)
      })
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    },
    goTemplate() {
      // 进入模板管理页面
      uni.navigateTo({
        url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
      })
    },
    setDefault() {
      console.log('setDefault==============', this.selectSheet)
      console.log('setDefault==============', this.sheetAllIncrement)
      console.log('setDefault orderIncrementInfos==============', this.orderIncrementInfos)
      // const selectedService = this.incrementList?.filter(i => i.isChecked).map(j => j.serviceType) || []
      // const service = this.incrementList?.filter(item => selectedService.includes(item.serviceType))
      // // 当前选中增值的所有互斥
      // return service.map(item => item.exclusiveServiceType || []).flat()
      const exclusiveServiceType = []
      this.sheetAllIncrement.forEach(item => {
        this.orderIncrementInfos.forEach(i => {
          if (i && i.serviceType === item.serviceType) {
            exclusiveServiceType.push(item.exclusiveServiceType)
          }
        })
      })
      const exclusiveService = exclusiveServiceType.flat()
      console.log('exclusiveService=========', exclusiveService)
      if (!this.selectSheet || !this.sheetAllIncrement) return null
      const arr = []
      this.sheetAllIncrement.forEach(item => {
        this.orderIncrementInfos.forEach(i => {
          if (i && i.serviceType === item.serviceType) {
            if ([SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.DAO_FU, SERVICE_TYPE.BAO_JIA].includes(item.serviceType)) {
              item.inputMoney = i.inputMoney
              item.isChecked = i.isChecked
            }
          }
        })
        item.isChecked = exclusiveService.includes(item.serviceType) ? false : item.isChecked
        arr.push(item)
      })
      this.$nextTick(() => {
        this.selectIncrements = [...arr]
        console.log('setDefault selectIncrements==============', this.selectIncrements)
      })
    },
    open(e) {
      this.$nextTick(async () => {
        console.log(this.state.userLastPrinter)
        console.log('open this.printData===========', this.printData)
        if (!this.isRepeat) {
          await this.getSheet()
        }
        if (this.isBatchPrint || this.isRepeat) {
          this.selectIncrements = null
        } else {
          const orderIncrementList = (this.printData[0]?.orderIncrementInfos || []).map(item => {
            return {
              serviceName: item.incrementName,
              serviceType: JSON.parse(item.incrementType),
              inputMoney: item.incrementValue,
              isChecked: true
            }
          })
          this.orderIncrementInfos = orderIncrementList || this.selectIncrement
          this.setDefault()
        }
        if (!this.isGetMail && !this.isCourier) {
          this.queryUserPrintPrivacySetting()
        }
        console.log('this.state mounted====', this.state)
        console.log('this.selectSheet mounted====', this.selectSheet)
        console.log('this.selectIncrement mounted====', this.selectIncrements)
        this.$refs.popup.open()
      })
    },
    close() {
      this.$nextTick(() => {
        this.$emit('close')
      })
    },
    triggerEvent: utils.debounce(function(item) {
      console.log('this.isRepeat', this.isRepeat)
      if (!this.isRepeat || !this.printData[0].billInfo) {
        if (!this.selectSheet) {
          uni.showToast({
            title: '请选择电子面单',
            icon: 'none',
            mask: true
          })
          return
        }
      }
      console.log('setDefault==============', this.sheetAllIncrement)
      console.log('setDefault orderIncrementInfos==============', this.orderIncrementInfos)
      // const orderServiceType = this.orderIncrementInfos.map(item => item.serviceType) || []
      const allServiceType = this.sheetAllIncrement.map(item => item.serviceType) || []
      const failedIncrement = this.orderIncrementInfos.filter(i => !allServiceType.includes(i.serviceType))
      console.log(failedIncrement)
      if (failedIncrement.length > 0) {
        uni.showToast({
          title: `该面单不支持${failedIncrement.map(i => i.serviceName).join(',')}增值服务,请重新选择面单打印。`,
          icon: 'none',
          mask: true
        })
        return
      }
      if (this.isGetMail) {
        this.getMailInfo('getMail')
      } else if (this.isCourier) {
        this.sendToCourier()
      } else {
        this.printAllOrder()
      }
      if (item && item.event) {
        this.$emit(item.event)
      }
    }, 1000),
    sendToCourier() {
      if (!this.selectSheet) {
        uni.showToast({
          title: '请选择业务员',
          icon: 'none',
          mask: true
        })
        return
      }
      // 参数拼接（包含快递员信息、订单信息）
      const orderIds = []
      let express = []
      let agentOrder = []
      console.log(this.selectIncrements)
      // const appreciationList = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
      const appreciationList = []
      // const selectedService = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
      // eslint-disable-next-line no-unused-expressions
      this.selectIncrements
        ?.filter(i => i.isChecked)
        .forEach(item => {
          if (
            [SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.BAO_JIA, SERVICE_TYPE.DAO_FU].includes(item.serviceType) &&
            item.inputMoney
          ) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              appreciationParamValue: item.inputMoney ? item.inputMoney.toString() : '',
              appreciationParamType: null
            })
          } else if (item.isChecked) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              appreciationParamValue: null,
              appreciationParamType: null
            })
          }
        })
      console.log(appreciationList)
      this.printData.forEach(item => {
        if (item.agentStatus === 1 || item.agentStatus === 3) {
          agentOrder.push(item)
        } else if (item.platStatus !== '0' && item.platStatus !== '1') {
          orderIds.push(item.kdgjOrderId)
          express.push(item.expressNo)
        }
      })
      express = Array.from(new Set(express))
      if (express.length > 1) {
        uni.hideLoading()
        uni.showModal({
          title: '提示',
          content: '请选择相同物流公司的订单进行批量操作',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      console.log('this.printData.length====', this.printData.length)
      console.log('orderIds.length====', orderIds.length)
      if (this.printData.length === agentOrder.length) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，不可提交给快递员',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      if (this.printData.length !== orderIds.length) {
        uni.showModal({
          title: '提示',
          content:
            orderIds.length === 0
              ? '选择的订单已经提交给业务员'
              : '部分订单已提交给快递员，仅将未操作的订单提交给快递员',
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success: resp => {
            if (resp.confirm && orderIds.length !== 0) {
              this.onBatSubmitCourier(appreciationList, orderIds)
            } else if (resp.cancel) {
              // console.log('用户点击取消')
            }
          }
        })
        return
      }
      this.onBatSubmitCourier(appreciationList, orderIds)
    },
    onBatSubmitCourier(appreciationList, orderIds) {
      uni.showLoading({
        title: '提交中...',
        mask: true
      })
      // 生成掌中通运单
      zztOrderNumberBat({
        appreciationParmInfos: JSON.stringify(appreciationList),
        empCode: this.selectSheet.electronicAccount,
        orderIds: JSON.stringify(orderIds),
        payType: this.selectSheet.payType ? this.selectSheet.payType.toString() : '3',
        version: '4',
        status: '0'
      })
        .then(res => {
          if (res.status) {
            this.close()
            let errMessage = `订单提交成功${res.result.successCount}条，失败${res.result.failCount}条`
            const params = {
              title: '提示',
              content: errMessage,
              cancelText: '继续寄件',
              confirmText: '查看订单',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: res => {
                if (res.confirm) {
                  uni.switchTab({
                    url: '/pages/printing/printing'
                  })
                } else if (res.cancel) {
                  this.setData({
                    canSubmit: false
                  })
                }
              }
            }

            if (Number(res.result.successCount) === 0) {
              if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
                errMessage += `\n原因:${res.result.failList[0].message}`
              } else {
                errMessage = res.result.failList[0].message
                params.cancelText = '拨打电话'
                params.cancelColor = '#333333'
                params.confirmText = '查看订单'
                params.confirmColor = '#0659EE'
                params.showCancel = true

                params.success = modalRes => {
                  if (modalRes.confirm) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  } else if (modalRes.cancel) {
                    uni.makePhoneCall({
                      phoneNumber: res.result.failList[0].staffMobile
                    })
                  }
                }
              }

              params.content = errMessage
              uni.showModal(params)
            } else {
              uni.hideLoading()
              // 提交成功落地页
              uni.navigateTo({
                url: `/my/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${res.result.successCount}&failNum=${res.result.failCount}`
              })
            }
            uni.hideLoading()
            this.$emit('refresh')
          } else {
            uni.hideLoading()
            if (res.message.indexOf('未实名') > -1) {
              uni.showModal({
                title: '温馨提示',
                content: `您的实名信息已失效，请重新
填写实名信息`,
                cancelText: '取消',
                confirmText: '去实名',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success(res) {
                  uni.hideLoading()

                  if (res.confirm) {
                    // 跳转到“申请协议关系”页面
                    app.globalData.putPreloadData(
                      'apply',
                      Promise.all([
                        getStaffInfoByCode({
                          request: JSON.stringify({
                            staffCode: arr[0].empCode
                          })
                        }),
                        getCustomerUserInfo()
                      ])
                    )
                    app.globalData.query = {}
                    uni.navigateTo({
                      url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.selectSheet.electronicAccount}&from=realName`
                    })
                  }
                }
              })
              return
            }
            uni.showModal({
              title: '提示',
              content: res.message,
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
          }
        })
        .finally(() => {
          uni.hideLoading()
        })
    },
    async printAllOrder() {
      console.log('this.printData====', this.printData)
      if (!app.globalData.store.getters.userLastPrinter || !app.globalData.store.getters.connectedPrinter) {
        uni.showModal({
          title: '提示',
          content: '请连接打印机后再打印',
          showCancel: false
        })
        return false
      }
      if (this.isOnline && !this.isRepeat && !(this.printData.length === 1 && this.printData[0].billInfo)) {
        if (!this.selectAddress || (this.selectAddress && !this.selectAddress.id)) {
          uni.showModal({
            title: '提示',
            content: '线上电子面单必须选择寄件人地址才可打印',
            showCancel: false
          })
          return false
        }
      }
      uni.showLoading({
        title: '打印中...',
        mask: true
      })
      const orderIds = this.printData.map(item => {
        return item.kdgjOrderId
      })
      const shopIds = this.printData.map(item => {
        return item.shopId
      })
      const privacyList = this.privateList
        .filter(item => {
          return item.checked
        })
        .map(item => item.value)
      const eface = this.selectSheet
      const appreciationList = []
      const platformId = this.printData[0].platformId
      let param = {}
      console.log('this.isRepeat====', this.isRepeat)
      if (this.isRepeat) {
        param = {
          orderIds,
          orderPlatformId: 'LocalStoreApp',
          sheetMode: app.globalData.store.getters.printTemplate
            ? app.globalData.store.getters.printTemplate.sheetMode
            : 'PRINT_SHEET',
          privacyList,
          deviceId:
            app.globalData.store.getters.userLastPrinter.flag === 0
              ? null
              : app.globalData.store.getters.userLastPrinter.deviceId,
          pFlag: app.globalData.store.getters.userLastPrinter.flag,
          qrcodeId:
            app.globalData.store.getters.userLastPrinter.flag === 2
              ? app.globalData.store.getters.userLastPrinter.qrcodeId
              : '',
          printer:
            app.globalData.store.getters.userLastPrinter.name ||
            app.globalData.store.getters.userLastPrinter.deviceLabel ||
            null,
          printChannelType: 1,
          printChannel: app.globalData.store.getters.userLastPrinter.flag === 0 ? 10 : 12
        }
        console.log('this.isRepeat param====', param)
      } else if (this.printData.length === 1 && this.printData[0].billInfo) {
        param = {
          orderIds,
          orderPlatformId: 'LocalStoreApp',
          printChannel: app.globalData.store.getters.userLastPrinter.flag === 0 ? 10 : 12,
          sheetMode: app.globalData.store.getters.printTemplate
            ? app.globalData.store.getters.printTemplate.sheetMode
            : 'PRINT_SHEET',
          privacyList,
          deviceId:
            app.globalData.store.getters.userLastPrinter.flag === 0
              ? null
              : app.globalData.store.getters.userLastPrinter.deviceId,
          pFlag: app.globalData.store.getters.userLastPrinter.flag,
          qrcodeId:
            app.globalData.store.getters.userLastPrinter.flag === 2
              ? app.globalData.store.getters.userLastPrinter.qrcodeId
              : '',
          printer:
            app.globalData.store.getters.userLastPrinter.name ||
            app.globalData.store.getters.userLastPrinter.deviceLabel ||
            null,
          printChannelType: 1,
          miniProgramPrintCO: {
            deviceId:
              app.globalData.store.getters.userLastPrinter.flag === 0
                ? null
                : app.globalData.store.getters.userLastPrinter.deviceId,
            pFlag: app.globalData.store.getters.userLastPrinter.flag,
            qrcodeId:
              app.globalData.store.getters.userLastPrinter.flag === 2
                ? app.globalData.store.getters.userLastPrinter.qrcodeId
                : '',
            printerName:
              app.globalData.store.getters.userLastPrinter.name ||
              app.globalData.store.getters.userLastPrinter.deviceLabel ||
              null,
            printChannelType: 1,
            sheetMode: app.globalData.store.getters.printTemplate
              ? app.globalData.store.getters.printTemplate.sheetMode
              : 'PRINT_SHEET'
          }
        }
      } else {
        let payType = 3
        const electronicAccount = {
          ...eface,
          electronicAccountId: eface.electronicAccount,
          electronicAccountType: eface.platformType
        }
        // eslint-disable-next-line no-unused-expressions
        this.selectIncrements
          ?.filter(i => i.isChecked)
          .forEach(item => {
            if (
              [SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.BAO_JIA, SERVICE_TYPE.DAO_FU].includes(item.serviceType) &&
              item.inputMoney
            ) {
              appreciationList.push({
                serviceCode: item.serviceCode,
                serviceName: item.serviceName,
                serviceType: item.serviceType,
                appreciationParamValue: item.inputMoney ? item.inputMoney.toString() : '',
                appreciationParamType: null
              })
            } else if (item.serviceType === 999) {
              if (eface.expressNo === 'SF' || eface.expressNo === 'EMS' || eface.expressNo === 'ZJS') {
                if (item.isChecked) {
                  payType = 3
                } else {
                  payType = 1
                }
              } else {
                payType = 3
              }
            } else if (item.isChecked) {
              appreciationList.push({
                serviceCode: item.serviceCode,
                serviceName: item.serviceName,
                serviceType: item.serviceType,
                appreciationParamValue: null,
                appreciationParamType: null
              })
            }
          })
        let supportFlag = false
        const name =
          app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel
        if (app.globalData.store.getters.userLastPrinter.flag === 0) {
          app.globalData.supportPrinters.forEach(function(e) {
            console.log('printName:', name)
            console.log('e:', e)
            console.log('name.indexOf(printName):', name.indexOf(e))
            if (name.indexOf(e) >= 0) {
              supportFlag = true
            }
          })
          if (!supportFlag) {
            uni.hideLoading()
            uni.showModal({
              title: '温馨提示',
              content: '该打印机不兼容，请连接适配打印机进行打印',
              cancelText: '我知道了',
              confirmText: '链接帮助',
              cancelColor: '#666666',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: '/pagesPackage/center/page/connectedHelp/connectedHelp'
                  })
                }
              }
            })
            return false
          }
        }
        const choicePhoneList = uni.getStorageSync('choicePhoneList')
        console.log('choicePhoneList===========', choicePhoneList)
        // const selectedService = this.selectIncrements?.map(j => j.serviceType) || []
        const selectS = this.selectIncrements?.find(j => j.serviceType === 26)
        if (selectS && selectS.isChecked) {
          if (this.isBatchPrint) {
            for (let i = 0; i < choicePhoneList.length; i++) {
              if (!choicePhoneList[i]) {
                uni.hideLoading()
                uni.showToast({
                  title: '密钥签收服务要求收件人手机号不能为空',
                  mask: true,
                  icon: 'none'
                })
                return
              }
            }
          } else {
            uni.hideLoading()
            const phoneNum = this.printData[0].receiver?.recMobile
            if (!phoneNum) {
              uni.showToast({
                title: '密钥签收服务要求收件人手机号不能为空',
                mask: true,
                icon: 'none'
              })
              return
            }
          }
        }
        param = {
          orderIds,
          electronicAccount,
          privacyList,
          orderPlatformId: 'LocalStoreApp',
          appreciationParamInfos: appreciationList,
          printer:
            app.globalData.store.getters.userLastPrinter.name ||
            app.globalData.store.getters.userLastPrinter.deviceLabel ||
            null,
          miniProgramPrintCO: {
            deviceId:
              app.globalData.store.getters.userLastPrinter.flag === 0
                ? null
                : app.globalData.store.getters.userLastPrinter.deviceId,
            pFlag: app.globalData.store.getters.userLastPrinter.flag,
            qrcodeId:
              app.globalData.store.getters.userLastPrinter.flag === 2
                ? app.globalData.store.getters.userLastPrinter.qrcodeId
                : '',
            printerName:
              app.globalData.store.getters.userLastPrinter.name ||
              app.globalData.store.getters.userLastPrinter.deviceLabel ||
              null,
            printChannelType: 1,
            sheetMode: app.globalData.store.getters.printTemplate
              ? app.globalData.store.getters.printTemplate.sheetMode
              : 'PRINT_SHEET',
            payType
          },
          senderId: this.selectAddress ? this.selectAddress.id : '',
          printChannel: app.globalData.store.getters.userLastPrinter.flag === 0 ? 10 : 12
        }
      }

      // flag为‘0’标识蓝牙打印机，否则为云打印
      // 如果是云打印，把数据提交给后端，后端返回结果，整个打印流程就结束了
      // 如果是蓝牙打印，前端把打印数据发送给服务端，服务端生成相应的CPCL指令，前端根据指令调用打印机打印
      const res =
        app.globalData.store.getters.userLastPrinter.flag === 0
          ? this.isRepeat
            ? await bluetoothRePrintApi(param)
            : await bluetoothPrintApi({ choosePrintCO: param })
          : !this.isRepeat
          ? await cloudPrintApi({ choosePrintCO: param })
          : await cloudPrintRePrintApi(param)
      console.log('打印返回:', res)
      uni.hideLoading()
      try {
        if (res.status) {
          const printResult = res.result // 云打印结果处理
          if (
            app.globalData.store.getters.userLastPrinter.flag !== 0 &&
            res.result &&
            res.result.realNameList &&
            Array.isArray(res.result.realNameList) &&
            res.result.realNameList.length > 0
          ) {
            console.log('进入realNameList')
            const realName = []
            const list = res.result.realNameList || []
            list.forEach((item, index) => {
              realName.push(item)
            })
            uni.showModal({
              title: '打印异常提示',
              content:
                realName.length === 1
                  ? '您提交的订单中寄件人手机号未实名,无法使用云打印打单。'
                  : `您提交的订单中有${list.length}个寄件人手机号未实名,无法使用云打印打单。`,
              cancelText: '暂不打印',
              confirmText: '立即实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                uni.hideLoading()

                if (res.confirm) {
                  // 跳转到“实名认证”页面
                  uni.navigateTo({
                    url: `/my/realName/realName?from=newOrder&realList=${JSON.stringify(encodeURIComponent(realName))}`
                  })
                } else if (res.cancel) {
                  // 跳转到“待打印”页面
                  uni.switchTab({
                    url: '/pages/printing/printing'
                  })
                }
              }
            })
            uni.hideLoading()
            return
          } // 蓝牙打印

          // let printSuccess = 0 // 获取用户当前操作系统

          const userSystem = app.globalData.userSystem
          let isIOS = false

          if (userSystem.indexOf('IOS') >= 0) {
            isIOS = true
          } // 安卓打印列表数据

          if (printResult !== undefined && printResult !== '' && printResult !== null) {
            const printList =
              printResult.miniProgramPrintDTO && Array.isArray(printResult.miniProgramPrintDTO)
                ? printResult.miniProgramPrintDTO
                : []

            for (let i = 0; i < printList.length; i++) {
              const thisPrintParam = printList[i] // 打印区域内容
              const order = {
                cpcl: thisPrintParam.printCPCL || null,
                printCPCLToBase64: thisPrintParam.printCPCLToBase64 || null
              }
              console.log('发送给打印机的参数：', order)
              let time = 0
              if (
                app.globalData.store.getters.grayMap &&
                app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
              ) {
                time = app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
              }
              console.log('打印间隔：', time)
              if (isIOS) {
                const ble = new BleUtil()

                try {
                  if (time) {
                    await ble.print(order, isIOS)
                    // printSuccess++
                  } else {
                    setTimeout(async () => {
                      await ble.print(order, isIOS)
                      // printSuccess++
                    }, time)
                  }
                } catch (e) {
                  console.warn(e)
                }
              } else {
                try {
                  if (time) {
                    const ble = new BleUtil()
                    // andriodList.push(order);
                    await ble.print([order], isIOS)
                    // printSuccess++
                  } else {
                    setTimeout(async () => {
                      const ble = new BleUtil()
                      // andriodList.push(order);
                      await ble.print([order], isIOS)
                      // printSuccess++
                    }, time)
                  }
                } catch (e) {
                  console.warn(e)
                }
              }
            }
          } // 打印安卓订单

          let msg = '打印失败'
          const errList = printResult.errorList && Array.isArray(printResult.errorList) ? printResult.errorList : []
          const errorCount = errList && Array.isArray(errList) ? errList.length : []
          let errMsg = '' // 判断是否连接云打印

          if (printResult.printEntityList.length > 0 && app.globalData.store.getters.userLastPrinter.flag === 0) {
            msg = `打印成功${printResult.printEntityList.length}条，失败${errorCount}条`
          } else {
            if (errorCount > 0) {
              // 云打印设备离线 提醒
              errMsg = errList[0].message

              if (errMsg.indexOf('离线') !== -1) {
                uni.showModal({
                  title: '打印失败',
                  content: `云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作`,
                  cancelText: '换打印机',
                  confirmText: '查看订单',
                  cancelColor: '#333333',
                  confirmColor: '#0659EE',
                  success(res) {
                    uni.hideLoading()

                    if (res.confirm) {
                      uni.switchTab({
                        url: '/pages/printing/printing'
                      })
                    } else if (res.cancel) {
                      uni.navigateTo({
                        url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                      })
                    }
                  }
                })
                uni.hideLoading()
                return
              }
            }

            // printSuccess = Number(orderIds.length) - Number(errorCount)
            if (errMsg) {
              errMsg = `\n原因:${errMsg}`
            }
            msg = `打印成功${printResult.printEntityList.length}条，失败${errorCount}条${errMsg}`
          }

          if (errorCount > 0) {
            if (printResult.printEntityList.length === 0) {
              const params = {
                title: '提示',
                content: msg,
                confirmText: '失败订单',
                confirmColor: '#0659EE',
                showCancel: false,
                success: res => {
                  uni.hideLoading()

                  if (res.confirm) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  } else if (res.cancel) {
                    //
                  }
                }
              }

              if (errMsg.indexOf('面单余额已用完') !== -1) {
                params.content = errMsg
                params.showCancel = true
                params.cancelText = '拨打电话'
                params.cancelColor = '#333333'

                params.success = modalRes => {
                  if (modalRes.confirm) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  } else if (modalRes.cancel) {
                    uni.makePhoneCall({
                      phoneNumber: errList[0].staffMobile
                    })
                  }
                }
              }

              uni.showModal(params)
            } else {
              uni.showModal({
                title: '提示',
                content: msg,
                cancelText: '失败订单',
                confirmText: '成功订单',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success: res => {
                  uni.hideLoading()

                  if (res.confirm) {
                    uni.navigateTo({
                      url: `/my/orderRecord/index?orderIds=${JSON.stringify(orderIds)}`
                    })
                  } else if (res.cancel) {
                    uni.switchTab({
                      url: '/pages/printing/printing'
                    })
                  }
                }
              })
            }
          } else {
            uni.hideLoading()
            uni.navigateTo({
              url: `/my/orderRecord/index?orderIds=${JSON.stringify(orderIds)}`
            })
            this.close()
            this.$emit('refresh')
          } // 判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

          if (!app.globalData.store.getters.keepAlived) {
            setTimeout(() => {
              console.log('断开打印机。。。。。。')
              bleUtil.closeBL()
            }, 6000 * printResult.printEntityList.length)
          } // 事件监听蓝牙打印

          utils.event.on('changeRepeatTag', () => {
            uni.hideLoading()
          }) // 如果云打印不要监听时间,初始化repeatTag,隐藏loading

          if (app.globalData.store.getters.userLastPrinter.flag !== 0) {
            uni.hideLoading()
          }
          this.close()
          this.$emit('refresh')
          return
        } // 返回false,根据message内容判断(目前两种情况:1.云打印设备离线 2.发件人手机号未实名),提示不同弹窗

        if (res.message === '请设置默认寄件人地址') {
          uni.navigateTo({
            url: '/pagesPackage/sendAddressBook/sendAddressBook'
          })
        }

        if (res.message.indexOf('未实名') > -1) {
          uni.hideLoading()
          uni.showModal({
            title: '温馨提示',
            content: `您的实名信息已失效，请重新
填写实名信息`,
            cancelText: '取消',
            confirmText: '去实名',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                app.globalData.putPreloadData(
                  'apply',
                  Promise.all([
                    getStaffInfoByCode({
                      request: JSON.stringify({
                        staffCode: this.selectSheet.electronicAccount
                      })
                    }),
                    getCustomerUserInfo()
                  ])
                )
                app.globalData.query = {}
                uni.navigateTo({
                  url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.selectSheet.electronicAccount}&from=realName`
                })
              }
            }
          })
          return
        }

        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success(res) {
            if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pagesPackage/sendAddressBook/sendAddressBook'
                })
              }
            }

            uni.hideLoading()
          }
        }) // 打印结束 释放按钮
        this.close()
        this.$emit('refresh')
        app.globalData.isPrintOk = false
      } catch (e) {
        console.warn('调用打印接口失败：', e)
      }

      uni.hideLoading()
    },
    async getMailInfo(popType) {
      const orderIds = this.printData.map(item => item.kdgjOrderId) || []
      const selectedService = this.selectIncrements?.map(j => j.serviceType) || []
      // 如果是获取面单则无需校验，如果是底部打印则进行密钥签收校验
      const choicePhoneList = uni.getStorageSync('choicePhoneList')
      // 底部打印
      if (selectedService.includes(26)) {
        const selectS = this.selectIncrements?.find(j => j.serviceType === 26)
        if (selectS && selectS.isChecked) {
          if (popType === 'print') {
            // 先进行密钥签收判断，再进行手机号校验
            for (let i = 0; i < choicePhoneList.length; i++) {
              if (!choicePhoneList[i]) {
                uni.showToast({
                  title: '密钥签收服务要求收件人手机号不能为空',
                  mask: true,
                  icon: 'none'
                })
                return
              }
            }
          } // 获取面单
          else if (popType === 'getMail') {
            const phoneNum = this.printData[0].receiver?.recMobile
            if (!phoneNum) {
              uni.showToast({
                title: '密钥签收服务要求收件人手机号不能为空',
                mask: true,
                icon: 'none'
              })
              return
            }
          }
        }
      }
      const eface = this.selectSheet
      let payType = 3
      const appreciationList = []
      const electronicAccount = {
        ...eface,
        electronicAccountId: eface.electronicAccount,
        electronicAccountType: eface.platformType
      }
      this.selectIncrements
        .filter(i => i.isChecked)
        .forEach(item => {
          if (
            [SERVICE_TYPE.DAI_SHOU, SERVICE_TYPE.BAO_JIA, SERVICE_TYPE.DAO_FU].includes(item.serviceType) &&
            item.inputMoney
          ) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              appreciationParamValue: item.inputMoney ? item.inputMoney.toString() : '',
              appreciationParamType: null
            })
          } else if (item.serviceType === 999) {
            if (eface.expressNo === 'SF' || eface.expressNo === 'EMS' || eface.expressNo === 'ZJS') {
              if (item.isChecked) {
                payType = 3
              } else {
                payType = 1
              }
            } else {
              payType = 3
            }
          } else if (item.isChecked) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              appreciationParamValue: null,
              appreciationParamType: null
            })
          }
        })
      const param = {
        electronicAccount,
        orderIds,
        senderId: this.selectAddress ? this.selectAddress.id : '',
        expressNo: eface?.expressNo,
        appreciationParamInfos: appreciationList,
        orderPlatformId: 'LocalStoreApp',
        payType
      }
      uni.showLoading()
      const res = await getBillCodeAheadApi(param)
      uni.hideLoading()
      if (res.status) {
        if (res.result.errorList.length > 0) {
          if (res.result.errorList[0].message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  app.globalData.putPreloadData(
                    'apply',
                    Promise.all([
                      getStaffInfoByCode({
                        request: JSON.stringify({
                          staffCode: eface.expressCode
                        })
                      }),
                      getCustomerUserInfo()
                    ])
                  )
                  app.globalData.query = {}
                  uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${eface.expressCode}&from=realName`
                  })
                }
              }
            })
            return
          }

          uni.showModal({
            title: '提示',
            content: res.result.errorList[0].message,
            showCancel: false
          })
        } else {
          uni.showModal({
            title: '提示',
            content: '获取面单成功',
            showCancel: false
          })
          this.close()
          this.$emit('refresh')
        }
      } else {
        if (res.message.indexOf('未实名') > -1) {
          uni.showModal({
            title: '温馨提示',
            content: `您的实名信息已失效，请重新填写实名信息`,
            cancelText: '取消',
            confirmText: '去实名',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                app.globalData.putPreloadData(
                  'apply',
                  Promise.all([
                    getStaffInfoByCode({
                      request: JSON.stringify({
                        staffCode: eface.expressCode
                      })
                    }),
                    getCustomerUserInfo()
                  ])
                )
                app.globalData.query = {}
                uni.navigateTo({
                  url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${eface.expressCode}&from=realName`
                })
              }
            }
          })
          return
        }

        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.print-pop {
  height: 80%;
}
.content {
  width: 100%;
  height: 65vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  .form {
    overflow-y: auto;
    .column {
      padding: 38rpx 31rpx 38rpx 31rpx;
      display: flex;
      align-items: center;
      border-bottom: 1rpx solid #ebeced;
      &.wrap {
        display: block;
        .column-select-list {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          justify-content: space-between;
          .gou {
            width: 36rpx;
            height: 24rpx;
            background: #006aff;
            border-radius: 351rpx 0 351rpx 0;
            position: absolute;
            bottom: 0;
            right: 0;
            &::before {
              position: absolute;
              content: ' ';
              width: 7rpx;
              height: 13rpx;
              transform: rotate(45deg);
              border-right: 2rpx solid #fff;
              border-bottom: 2rpx solid #fff;
              top: 4rpx;
              left: 16rpx;
            }
          }
          .select-col {
            width: 335rpx;
            border-radius: 351rpx;
            background: #f2f3f5;
            color: #1f2835;
            font-size: 28rpx;
            text-align: center;
            margin-top: 20rpx;
            padding: 16rpx 0;
            position: relative;
            &.select {
              background: #e6f0ff;
              color: #006aff;
            }
          }
        }
      }
      .column-left {
        width: 184rpx;
        color: #5c626c;
        font-size: 28rpx;
      }
      .column-text {
        flex: 1;
        //超出隐藏
        overflow-x: hidden;
        //溢出显示
        text-overflow: ellipsis;
        //文本一行不换行直到遇到换行符
        white-space: nowrap;
        color: #999da3;
        font-size: 28rpx;
        &.has-select {
          color: #1f2835;
        }
      }
      .column-right {
        min-width: 44rpx;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        &.has-content {
          min-width: 150rpx;
        }
        .right-text {
          font-size: 28rpx;
          color: #999da3;
          display: flex;
          align-items: center;
          &.dis-connect {
            color: #eb2a33;
          }
          .point {
            margin-right: 8rpx;
            width: 16rpx;
            height: 16rpx;
            background: #37c21b;
            border-radius: 50%;
            &.dis-connect-point {
              background: #eb2a33;
            }
          }
        }
        .right-icon {
          width: 44rpx;
          height: 44rpx;
        }
      }
    }
  }
  .content-btn-list {
    padding: 19rpx 32rpx;
    .btn {
      background: #006aff;
      width: 686rpx;
      height: 88rpx;
      border-radius: 44rpx;
      color: #ffffff;
      font-size: 32rpx;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
