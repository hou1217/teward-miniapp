<template>
  <view class="reconciliation-statement">
    <view class="header">
      <view class="header-col" :class="selectTab === 1 ? 'active' : ''" @tap="showTimePop">
        <view class="header-col-text">{{ timeText }}</view>
        <image
          v-if="selectTab === 1"
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-down-arrow.png"
        />
        <image
          v-else
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
      <view class="header-col" :class="selectTab === 2 ? 'active' : ''" @tap="showSheetPop">
        <view class="header-col-text">{{ sheetText }}</view>
        <image
          v-if="selectTab === 2"
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-down-arrow.png"
        />
        <image
          v-else
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
      <view class="header-col" :class="selectTab === 3 ? 'active' : ''" @tap="showCustomerPop">
        <view class="header-col-text">{{ customerText }}</view>
        <image
          v-if="selectTab === 3"
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/blue-down-arrow.png"
        />
        <image
          v-else
          class="down-icon"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/gray-down-arrow.png"
        />
      </view>
    </view>
    <view class="number-wrap">
      <view class="number-info">
        <image
          class="green-bkg"
          src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/circle-right-icon.png"
        />
        <view v-if="!sheetInfo && !customerInfo" class="customer-info">
          <image
            class="customer-icon"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/customer.png"
          />
          <view class="customer-text">全部客户</view>
        </view>
        <view v-if="sheetInfo && !customerInfo" class="customer-info">
          <view :class="`platform-logo platform-logo-` + sheetInfo.eOrderType"></view>
          <view class="customer-text">
            <view class="sheet-name">{{ sheetInfo.eleAccountName }}-{{ sheetInfo.eleSiteName }}</view>
            <view class="sheet-account">{{ sheetInfo.eleAccount }} </view>
          </view>
        </view>
        <view v-if="customerInfo" class="customer-info">
          <image
            class="customer-icon"
            src="https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/uni-app/customer.png"
          />
          <view class="customer-text">
            <view class="customer-detail">
              <view class="customer-name">{{ customerInfo.smbCustomerName }}</view>
              <view class="customer-mobile">{{ customerInfo.smbCustomerMobile }}</view>
            </view>
            <view class="address">{{ customerInfo.smbCustomerAddress }}</view>
          </view>
        </view>
        <view class="number-total-wrap">
          <view class="number-total-col">
            <view class="number-total-number">{{ sendCount }}</view>
            <view class="number-total-text">发货量</view>
          </view>
          <view class="line"></view>
          <view v-if="customerInfo" class="number-total-col">
            <view class="number-total-number">{{ eleCount }}</view>
            <view class="number-total-text">发货电子面单</view>
          </view>
          <view v-else class="number-total-col">
            <view class="number-total-number">{{ customerCount }}</view>
            <view class="number-total-text">客户数量</view>
          </view>
        </view>
      </view>
    </view>
    <view class="list">
      <view v-if="dataList.length > 0" class="data-list">
        <view class="table-header">
          <view class="table-header-col">日期</view>
          <view class="table-header-col">发货量</view>
        </view>
        <scroll-view class="scroll-wrap" scroll-y="true">
          <view
            v-for="(item, index) in dataList"
            :key="index"
            class="table-data-list"
            :class="index % 2 === 0 ? 'line' : ''"
          >
            <view class="table-data-col">{{ item.statDate }}</view>
            <view class="table-data-col">{{ item.sendCount }}</view>
          </view>
        </scroll-view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </view>
    <!--    <view v-if="dataList.length > 0" class="footer">-->
    <!--      <view v-if="!customerInfo" class="can-download-btn" @tap="downLoad">导出账单</view>-->
    <!--      <view v-else class="can-not-download-btn">-->
    <!--        <view class="main-text">导出账单</view>-->
    <!--        <view class="sub-text">客户维度账单暂不支持导出明细</view>-->
    <!--      </view>-->
    <!--    </view>-->
    <select-sheet-pop
      v-if="sheetPopVisible"
      :select-default="sheetPopDefault"
      :search-params="searchParams"
      :text="sheetSearchText"
      @change="changeSheet"
      @changeSearchText="changeSheetSearchText"
      @close="closeSheetPop"
    />
    <select-customer-pop
      v-if="customerPopVisible"
      :select-default="customerPopDefault"
      :search-params="searchParams"
      :text="customerSearchText"
      @change="changeCustomer"
      @changeSearchText="changeCustomerSearchText"
      @close="closeCustomerPop"
    />
    <view class="tui-dropdownlist" :class="[timePopVisible ? 'tui-dropdownlist-show' : '']">
      <view class="select-wrap">
        <view
          v-for="item in btnList"
          :key="item.type"
          class="select-col"
          :class="timeType === item.type ? 'active' : ''"
          @click="onChangeTab(item)"
          >{{ item.label }}</view
        >
      </view>
      <view v-if="timeType === 4" class="calendar-wrap">
        <datetime-picker
          v-model="rangeValue"
          type="daterange"
          :end="getDay()"
          :start="getStartDay()"
          @input="refreshFilterTime"
          @reset="reset"
        />
      </view>
    </view>
    <view
      class="tui-dropdownlist-mask"
      :class="[timePopVisible ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>
<script>
import dayjs from 'dayjs'
import SelectSheetPop from '@/my/reconciliationStatement/components/select-sheet-pop.vue'
import SelectCustomerPop from '@/my/reconciliationStatement/components/select-customer-pop.vue'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker.vue'
import { getScalperStatApi, listScalperStatDetailApi } from '@/api/customerBill'

export default {
  name: 'reconciliationStatement',
  components: { datetimePicker, SelectCustomerPop, SelectSheetPop },
  data() {
    return {
      showCalendar: false,
      timeText: '本月',
      timeType: 1,
      sheetText: '全部面单',
      sheetInfo: null,
      customerText: '全部客户',
      customerInfo: null,
      dataList: [],
      sheetPopVisible: false,
      sheetPopDefault: null,
      customerPopVisible: false,
      customerPopDefault: 9999,
      selectTab: '',
      timePopVisible: false,
      rangeValue: [],
      timeOutHandler: null,
      oneceTimeHandler: null,
      customerCount: 0,
      sendCount: 0,
      eleCount: 0,
      searchParams: {},
      sheetSearchText: '',
      customerSearchText: ''
    }
  },
  computed: {
    btnList() {
      const current = new Date()
      const month = new Date().getMonth()
      const pre = new Date(current.setMonth(current.getMonth() - 1))
      const preMonth = pre.getMonth()
      const pre2 = new Date(current.setMonth(current.getMonth() - 1))
      const pre2Month = pre2.getMonth()
      return [
        {
          label: '本月',
          value: month + 1,
          type: 1
        },
        {
          label: `${preMonth + 1}月`,
          value: preMonth + 1,
          type: 2
        },
        {
          label: `${pre2Month + 1}月`,
          value: pre2Month + 1,
          type: 3
        },
        {
          label: '自定义',
          value: '',
          type: 4
        }
      ]
    }
  },
  async onLoad(options) {
    if (options) {
      console.log(' options===>', options)
      if (options.timeType) {
        this.timeType = JSON.parse(options.timeType)
        if (this.timeType === 4) {
          this.rangeValue = JSON.parse(options.timeRange)
          console.log(' this.rangeValue 11====>', this.rangeValue)
        }
        this.timeText = this.getTimeLabel()
      }
      if (options.sheet) {
        this.sheetInfo = JSON.parse(decodeURIComponent(options.sheet))
        console.log(' this.sheetInfo===>', this.sheetInfo)
        this.sheetText = `${this.sheetInfo.eleAccountName}-${this.sheetInfo.eleSiteName}`
        this.sheetPopDefault = {
          ...this.sheetInfo,
          key: `${this.sheetInfo.eleAccount}-${this.sheetInfo.eleSiteCode}-${this.sheetInfo.eOrderType}`
        }
      }
      if (options.customer) {
        this.customerInfo = JSON.parse(decodeURIComponent(options.customer))
        console.log(' this.customerInfo===>', this.customerInfo)
        this.customerText = `${this.customerInfo.smbCustomerName}-${this.customerInfo.smbCustomerMobile}`
        this.customerPopDefault = {
          ...this.customerInfo,
          key: `${this.customerInfo.smbCustomerName}-${this.customerInfo.smbCustomerMobile}`
        }
      }
    }
    const res = await this.$handleUserLogin()
    if (!res) return
    this.getDataList()
    this.getState()
  },
  onShow() {},
  methods: {
    refreshOnLoad() {
      this.getDataList()
      this.getState()
    },
    getParams() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      const params = {}
      if (this.timeType === 1) {
        params.beginTime = `${year}-${month + 1 < 10 ? '0' : ''}${month + 1}-01 00:00:00`
        params.endTime = dayjs(new Date()).format('YYYY-MM-DD 23:59:59')
      } else if (this.timeType === 2) {
        // 创建一个新的日期对象，避免修改原始日期
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 1))
        console.log('getParams ===>', pre)
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        params.beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01 00:00:00`
        params.endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()} 23:59:59`
      } else if (this.timeType === 3) {
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 2))
        console.log('getParams ===>', pre)
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        params.beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01 00:00:00`
        params.endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()} 23:59:59`
      } else if (this.timeType === 4) {
        params.beginTime = `${this.rangeValue[0]} 00:00:00`
        params.endTime = `${this.rangeValue[1]} 23:59:59`
      }
      params.smbCustomerMobile = this.customerInfo?.smbCustomerMobile || ''
      params.eleAccount = this.sheetInfo?.eleAccount || ''
      params.eleSiteCode = this.sheetInfo?.eleSiteCode || ''
      if (this.customerInfo?.smbCustomerUID) params.smbCustomerUID = this.customerInfo.smbCustomerUID
      return params
    },
    getState() {
      const params = this.getParams()
      console.log('getState params===>', params)
      getScalperStatApi({ ...params }).then(res => {
        if (res.status) {
          this.sendCount =
            res.result.sendCount === null || res.result.sendCount === undefined ? '-' : res.result.sendCount
          this.customerCount =
            res.result.customerCount === null || res.result.customerCount === undefined ? '-' : res.result.customerCount
          this.eleCount = res.result.eleCount === null || res.result.eleCount === undefined ? '-' : res.result.eleCount
        } else {
          this.sendCount = '-'
          this.customerCount = '-'
          this.eleCount = '-'
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    getDataList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const params = this.getParams()
      console.log('getDataList params===>', params)
      listScalperStatDetailApi(params).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          this.dataList = res.result || []
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            duration: 2000
          })
        }
      })
    },
    // async downLoad() {
    //   const params = {
    //     startTime: `${this.rangeValue[0]} 00:00:00`,
    //     endTime: `${this.rangeValue[1]} 23:59:59`,
    //     shareAccount: this.sheetInfo.shareUserName,
    //     electronicAccount: this.sheetInfo.electricCode,
    //     siteCode: this.sheetInfo.siteCode,
    //     vendorCode: this.sheetInfo.vendorCode,
    //     expressNo: this.sheetInfo.expressNo,
    //     shopId: this.sheetInfo.shopId
    //   }
    //   const res = await pageShareAccountUserDetailNewExportApi(params)
    //
    //   if (res.status) {
    //     uni.showLoading({
    //       title: '下载中',
    //       mask: true
    //     })
    //     this.checkBillStatus(res.result)
    //   } else {
    //     uni.showToast({
    //       title: res.message,
    //       icon: 'none',
    //       duration: 2000
    //     }) // return
    //   }
    //
    //   this.oneceTimeHandler = setTimeout(() => {
    //     uni.hideLoading()
    //
    //     if (this.timeOutHandler !== '' && typeof this.timeOutHandler === 'number') {
    //       clearInterval(this.timeOutHandler)
    //       uni.showToast({
    //         title: '下载超时，请重试',
    //         icon: 'none',
    //         mask: true
    //       })
    //     }
    //   }, 30000)
    // },
    //
    // checkBillStatus(fileKey) {
    //   const that = this
    //   this.timeOutHandler = setTimeout(() => {
    //     const params = {
    //       fileKey
    //     }
    //     pollingExportApi(params)
    //       .then(res => {
    //         if (res.status) {
    //           if (res.result) {
    //             console.log('pollingExportStatus=====', res.result)
    //             console.log('pollingExportStatus=====', decodeURIComponent(res.result))
    //             const url = decodeURIComponent(res.result).split('?')[1]
    //             const query = url.split('&')[0]
    //             const data = query.split('data=')[1]
    //             const remoteFileId = JSON.parse(data).remoteFileId
    //             const file = remoteFileId.split(',')
    //             let fileEx = ''
    //             if (file && file.length > 1) {
    //               fileEx = file[1].split('.').pop()
    //             } else {
    //               fileEx = file[0].split('.').pop()
    //             }
    //             const fileName = `共享面单明细-${new Date().getTime()}.${fileEx}`
    //             uni.hideLoading()
    //             this.$GDownload
    //               .downloadFile({
    //                 // #ifdef MP-WEIXIN
    //                 filePath: `${uni.env.USER_DATA_PATH}/${fileName}`,
    //                 // #endif
    //                 url: res.result, // 下载url
    //                 fileName
    //               })
    //               .then(downloadRes => {
    //                 console.log('downloadFile downloadRes', downloadRes)
    //                 // 下载完成后转发
    //                 uni.showModal({
    //                   title: '',
    //                   content: '账单已导出为Excel，可直接分享给对账人',
    //                   confirmText: '分享',
    //                   showCancel: true,
    //                   confirmColor: '#0659EE',
    //                   success(res) {
    //                     if (res.confirm) {
    //                       that.$GShare
    //                         .shareFile({
    //                           filePath: downloadRes.filePath || downloadRes.tempFilePath,
    //                           fileName
    //                         })
    //                         .then(res => {
    //                           console.log('res ===>', res)
    //                         })
    //                         .catch(err => {
    //                           console.log('err ===>', err)
    //                         })
    //                     } else if (res.cancel) {
    //                       console.log('cancel ===>', res)
    //                     }
    //                   }
    //                 })
    //               })
    //               .catch(err => {
    //                 console.error(err)
    //               })
    //             this.timeOutHandler = ''
    //           } else {
    //             this.checkBillStatus(fileKey)
    //           }
    //         } else {
    //           uni.hideLoading({ noConflict: true })
    //           clearInterval(this.oneceTimeHandler)
    //           uni.showToast({
    //             title: res.message,
    //             icon: 'none',
    //             duration: 2000
    //           })
    //         }
    //       })
    //       .catch(err => {
    //         uni.hideLoading({ noConflict: true })
    //         clearInterval(this.oneceTimeHandler)
    //         uni.showToast({
    //           title: err.message,
    //           icon: 'none',
    //           duration: 2000
    //         })
    //       })
    //   }, 1000)
    // },
    setRangeValue() {
      const year = new Date().getFullYear()
      const month = new Date().getMonth()
      console.log(new Date().getDate())
      this.rangeValue = [
        `${year}-${month + 1 < 10 ? '0' : ''}${month + 1}-01`,
        `${year}-${month + 1 < 10 ? '0' : ''}${month + 1}-${
          new Date().getDate() < 10 ? '0' : ''
        }${new Date().getDate()}`
      ]
    },
    onChangeTab(item) {
      if (item.type === 4) {
        this.getRangeValue()
        this.timeType = item.type
        this.timeText = this.getTimeLabel()
      } else {
        this.showCalendar = false
        this.timeType = item.type
        this.timeText = item.label
        this.timePopVisible = false
        this.selectTab = 1
        this.refreshOnLoad()
      }
    },
    getRangeValue() {
      if (this.timeType === 2) {
        // 创建一个新的日期对象，避免修改原始日期
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 1))
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        const beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01`
        const endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()}`
        this.rangeValue = JSON.parse(JSON.stringify([beginTime, endTime]))
        console.log('this.rangeValue===>2', this.rangeValue)
      }
      if (this.timeType === 3) {
        // 创建一个新的日期对象，避免修改原始日期
        const previousMonthDate = new Date()
        // 设置月份为前一个月
        const pre = new Date(previousMonthDate.setMonth(previousMonthDate.getMonth() - 2))
        const preYear = pre.getFullYear()
        const preMonth = pre.getMonth()
        const beginTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-01`
        const endTime = `${preYear}-${preMonth + 1 < 10 ? '0' : ''}${preMonth + 1}-${new Date(
          preYear,
          preMonth + 1,
          0
        ).getDate()}`
        this.rangeValue = JSON.parse(JSON.stringify([beginTime, endTime]))
        console.log('this.rangeValue===>3', this.rangeValue)
      }
      if (this.timeType === 1) {
        const year = new Date().getFullYear()
        const month = new Date().getMonth()
        const beginTime = `${year}-${month + 1 < 10 ? '0' : ''}${month + 1}-01`
        const endTime = dayjs(new Date()).format('YYYY-MM-DD')

        this.rangeValue = JSON.parse(JSON.stringify([beginTime, endTime]))
        console.log('this.rangeValue===>1', this.rangeValue)
      }
    },
    showTimePop() {
      this.timePopVisible = true
    },
    reset() {
      this.timePopVisible = false
      this.selectType = 1
      this.timeType = 1
      this.timeText = '本月'
      this.refreshOnLoad()
    },
    refreshFilterTime() {
      console.log(this.rangeValue)
      this.timeType = 4
      this.timeText = this.getTimeLabel()
      this.timePopVisible = false
      this.selectTab = 1
      this.refreshOnLoad()
    },
    getTimeLabel() {
      const time = this.btnList.find(item => item.type === this.timeType)
      if (this.timeType === 4) {
        console.log(' this.rangeValue 22====>', this.rangeValue)
        if (!this.rangeValue || this.rangeValue.length === 0) return ''
        return `${this.rangeValue[0].substring(5, 10)}~${this.rangeValue[1].substring(5, 10)}`
      }
      return time.label
    },
    getStartDay() {
      return dayjs(new Date())
        .subtract(90, 'day')
        .format('YYYY-MM-DD')
    },
    getDay() {
      return dayjs(new Date()).format('YYYY-MM-DD')
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      console.log(this.rangeValue)
      this.timePopVisible = false
      if (this.timeType === 4) {
        // 刷新列表
        this.refreshOnLoad()
      }
    },
    changeSheetSearchText(e) {
      console.log('changeSheetSearchText ===>', e)
      this.sheetSearchText = e || ''
    },
    changeSheet(e) {
      this.sheetPopDefault = e
      this.customerInfo = null
      this.customerText = '全部客户'
      this.customerPopDefault = null
      if (!e) {
        this.sheetText = '全部面单'
        this.sheetInfo = null
      } else {
        this.sheetText = `${e.eleAccountName}-${e.eleSiteName}`
        this.sheetInfo = e
      }
      this.selectTab = 2
      this.sheetPopVisible = false
      this.refreshOnLoad()
    },
    closeSheetPop() {
      this.sheetPopVisible = false
    },
    changeCustomerSearchText(e) {
      console.log('changeSheetSearchText ===>', e)
      this.customerSearchText = e || ''
    },
    changeCustomer(e) {
      this.customerPopDefault = e
      console.log('changeCustomer===>', e)
      if (!e) {
        this.customerText = '全部客户'
        this.customerInfo = null
      } else {
        this.customerText = `${e.smbCustomerName}-${e.smbCustomerMobile}`
        this.customerInfo = e
      }
      this.selectTab = 3
      this.customerPopVisible = false
      this.refreshOnLoad()
    },
    closeCustomerPop() {
      this.customerPopVisible = false
    },
    showSheetPop() {
      console.log('showSheetPop ===>')
      this.searchParams = this.getParams()
      this.sheetPopVisible = true
      this.customerPopVisible = false
      this.timePopVisible = false
    },
    showCustomerPop() {
      console.log('showCustomerPop ===>', this.customerPopDefault)
      this.searchParams = this.getParams()
      this.customerPopVisible = true
      this.sheetPopVisible = false
      this.timePopVisible = false
    }
  }
}
</script>

<style scoped lang="scss">
.select-wrap {
  padding: 20rpx 30rpx;
  display: flex;
  align-items: center;
  .select-col {
    padding: 8rpx 32rpx;
    border-radius: 250rpx;
    background: #f2f3f5;
    font-size: 24rpx;
    color: rgba(0, 0, 0, 0.88);
    border: 1rpx solid #f2f3f5;
    margin-right: 20rpx;
    &.active {
      border: 1rpx solid #006aff;
      background: #e6f0ff;
      color: #006aff;
    }
  }
}
.calendar-wrap {
  padding-bottom: 20rpx;
}
.tui-dropdownlist-mask {
  position: fixed;
  top: 100rpx;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 9;
  transition: all 0.2s ease-in-out;
  opacity: 0;
  visibility: hidden;
  overflow: hidden;
  &.tui-mask-show {
    opacity: 1;
    visibility: visible;
  }
}
.tui-dropdownlist {
  width: 100%;
  max-height: 1000rpx;
  position: absolute;
  background: #fff;
  overflow: hidden;
  box-sizing: border-box;
  // padding-top: 10rpx;
  // padding-bottom: 26rpx;
  left: 0;
  top: 100rpx;
  visibility: hidden;
  transition: all 0.2s ease-in-out;
  z-index: 998;

  &.tui-dropdownlist-show {
    visibility: visible;
  }
}
.reconciliation-statement {
  background-color: #f5f8fc;
  .footer {
    position: fixed;
    width: 100%;
    box-sizing: border-box;
    bottom: 0;
    left: 0;
    border-top: 1rpx solid #ebeced;
    padding: 19rpx 32rpx calc(19rpx + env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
    .can-download-btn {
      border-radius: 44rpx;
      background: #006aff;
      padding: 25rpx 0;
      text-align: center;
      font-size: 32rpx;
      font-weight: 500;
      color: #ffffff;
      width: 100%;
    }
    .can-not-download-btn {
      border-radius: 44rpx;
      background: #f2f3f5;
      width: 100%;
      .main-text {
        font-size: 32rpx;
        font-weight: 500;
        padding-top: 12rpx;
        color: #c2c4c8;
        text-align: center;
      }
      .sub-text {
        font-size: 22rpx;
        padding-top: 2rpx;
        padding-bottom: 5rpx;
        color: #c2c4c8;
        text-align: center;
      }
    }
  }
  .list {
    padding: 0 20rpx;
    .data-list {
      border-radius: 20rpx;
      background: #ffffff;
      .scroll-wrap {
        max-height: calc(100vh - 600rpx);
      }
      .table-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 29rpx 48rpx;
        .table-header-col {
          font-size: 28rpx;
          color: rgba(0, 0, 0, 0.4);
        }
      }
      .table-data-list {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 38rpx 48rpx;
        &.line {
          background: #f8f9fa;
        }
        .table-data-col {
          font-size: 28rpx;
          color: #1f2835;
        }
      }
    }
  }
  .number-wrap {
    padding: 20rpx 24rpx;
    .number-info {
      border-radius: 24rpx;
      background: #e7f3ff;
      border: 2rpx solid #ffffff;
      padding: 30rpx 24rpx;
      position: relative;
      overflow: hidden;
      .green-bkg {
        position: absolute;
        top: -52rpx;
        right: -54rpx;
        width: 221rpx;
        height: 127rpx;
      }
      .number-total-wrap {
        border-radius: 20rpx;
        background: linear-gradient(180deg, #f6fcff 0%, #ffffff 39%, #ffffff 100%);
        border: 3rpx solid;
        border-image: linear-gradient(180deg, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        padding: 24rpx 0;
        display: flex;
        align-items: center;
        .line {
          width: 1rpx;
          height: 80rpx;
          background-color: #d6d8da;
        }
        .number-total-col {
          text-align: center;
          flex: 1;
          .number-total-number {
            font-size: 36rpx;
            font-weight: 500;
            color: #1f2835;
          }
          .number-total-text {
            font-size: 24rpx;
            padding-top: 8rpx;
            color: #5c626c;
          }
        }
      }
      .customer-info {
        display: flex;
        align-items: center;
        padding-bottom: 28rpx;
        .platform-logo {
          width: 46rpx;
          height: 46rpx;
          background-size: 42rpx 42rpx;
        }
        .customer-icon {
          width: 46rpx;
          height: 46rpx;
        }
        .customer-text {
          padding-left: 16rpx;
          font-size: 32rpx;
          color: #1f2835;
          .customer-detail {
            display: flex;
            align-items: center;
            .customer-name {
              font-size: 32rpx;
              color: #1f2835;
              font-weight: 500;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              max-width: 350rpx;
            }
            .customer-mobile {
              font-size: 28rpx;
              padding-left: 16rpx;
              color: #999da3;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
          .address {
            font-size: 24rpx;
            padding-top: 8rpx;
            color: #999da3;
            overflow: hidden;
            text-overflow: ellipsis;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            max-width: 600rpx;
          }
          .sheet-name {
            font-size: 32rpx;
            font-weight: 500;
            color: #1f2835;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 600rpx;
          }
          .sheet-account {
            font-size: 24rpx;
            color: #999da3;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 600rpx;
          }
        }
      }
    }
  }
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16rpx 20rpx;
    background-color: #fff;
    .header-col {
      padding: 8rpx 20rpx;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-radius: 44rpx;
      background: #f2f3f5;
      width: 183rpx;
      height: 46rpx;
      border: 1rpx solid #f2f3f5;
      &.active {
        border: 1rpx solid #006aff;
        background-color: #e6f0ff;
        .header-col-text {
          color: #006aff;
        }
      }
      .header-col-text {
        max-width: 150rpx;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 24rpx;
        color: #5c626c;
      }
      .down-icon {
        width: 28rpx;
        height: 28rpx;
      }
    }
  }
}
</style>
