<template>
  <view>
    <search-time-filter
      id="searchTimeFilter"
      ref="searchTimeFilter"
      v-model="filterObj"
      @timeRange="timeRangeEvent"
      @handleSearch="searchEvent"
      @input="changeSearch"
    ></search-time-filter>
    <view style="padding: 300rpx 30px 30px 30px;">
      <view class="btnwtrap"><cell url='https://work.weixin.qq.com/gm/06af0aa55871d2482c2d25da7b56f57d'/></view>
      
    </view>
    
    <!-- 数据为空时 -->
    <empty v-if="!isLogin" :is-empty="isEmpty"></empty>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import searchTimeFilter from '@/components/searchTimeFilter/searchTimeFilter'
import empty from '@/components/empty/empty'
import { event, showTip } from '@/utils/util'

const today = new Date()
const app = getApp()
export default {
  components: {
    searchTimeFilter,
    empty
  },
  // 生命周期函数--监听页面加载
  data() {
    return {
      orderInfo: {},
      timePickerVisible: false,
      pageName: 'printing',
      isCourier: false,
      selectIncrement: null,
      printPopVisible: false,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      isEmpty: true,

      // 列表数据为空时显示提示信息
      printFlag: true,

      timeRange: {},
      showSubmitCourier: '1',

      // 0：提交给快递员，1：直接打印，2：提交给供货商
      refreshFlag: true,

      isLogin: false,

      // 选择的供货商信息
      supplierItem: null,

      hobbyMaskShow: '',
      value: '',
      recMobile: '', // 收件人手机号
      recPhone: '', // 收件人固话,
      hasChecked: [],
      filterObj: {
        isFocus: false,
        search: '',
        activeIndex: 1,
        selectH: 0,
        btnText: '近31天',
        dateType: 'last_month',
        preDateType: 'last_month',
        range: [
          dayjs(today)
            .add(-30, 'day')
            .format('YYYY-MM-DD'),
          dayjs(today).format('YYYY-MM-DD')
        ]
      },
      btnInfo: {},
      modifySource: ''
    }
  },
  async onLoad(options) {
    event.on('REFRESH-PRINTING', this.setRefreshFlag) // 获得组件
    event.on('RESETFILTER', this.resetFilter) // 清空删选

    // console.log('printing-onLoad-------'); // 获取组件。组件间的通信是： 源组件event -> js -> 目标组件（函数）
    this.moreOperations = this.$refs.moreOperations
    this.printing = this.$refs.printing
    this.searchTime = this.$refs.searchTimeFilter
    // console.log(app.globalData.store.getters.userInfo);
    this.setData({
      isLogin: !app.globalData.store.getters.mobile,
      hobbyMaskShow: uni.getStorageSync('hobby')
    })
    const loginRes = await this.$handleUserLogin(false)
    this.isLogin = !loginRes
    if (!loginRes) {
      return
    }
    uni.setStorageSync('choicePhoneList', [])
  },
  onShow() {
    // this.selectIncrement = []
    this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    console.log('onShow this.selectIncrement======', this.selectIncrement)
    const pages = getCurrentPages()
    const currPage = pages[pages.length - 1]
    // if (currPage.data.supplierItem == undefined || currPage.data.supplierItem == '') {
    // } else {
    //   this.supplierItem = currPage.data.supplierItem
    // }
    this.supplierItem = uni.getStorageSync('selectedSupplier') || null
    if (currPage.data.refreshFlag == undefined || currPage.data.refreshFlag == '') {
    } else {
      this.refreshFlag = currPage.data.refreshFlag
    }

    this.onShowLoad()
  },
  onReady() {
    this.refreshFlag = false
    // 暂时屏蔽
    this.searchTime.timeChuan({
      date: this.filterObj.range
    })
    // this.searchTime.searchBlock({
    //   curr: 3
    // })
    this.setData({
      isLogin: !app.globalData.store.getters.mobile
    })
    uni.removeStorageSync('newOrder')
  },
  onUnload() {
    app.globalData.isPrintOk = false
  },
  onHide() {
    app.globalData.isPrintOk = false
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    if (!app.globalData.store.getters.mobile) {
      return
    }
    this.printing.getDiscountBillActivity()
    this.printing.onPullDownRefreshEvent()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.printing.onReachBottomEvent()
  },
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(ops) {
    let url = ''

    if (ops.from === 'button') {
      const billCode = ops.target.dataset.text // 来自页面内转发按钮

      // console.log('ops.target', ops.target);
      url = `/pages/index/index?billCode=${billCode}`
    }

    return {
      title: `运单号：${billCode}`,
      path: url,
      imageUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
      success(res) {
        // console.log('res', res);
      }
    }
  },
  methods: {
    closeTimePicker() {
      this.timePickerVisible = false
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    changeSearch(e) {
      // console.log('-----changeSearch:', e)
      this.filterObj = {
        ...this.filterObj,
        ...e
      }
      this.$nextTick(() => {
        this.filterObj = JSON.parse(JSON.stringify(this.filterObj))
      })
    },
    // 时间范围查询
    timeRangeEvent(e) {
      this.printing.timeRangeEvent(e)
    },

    // 搜索框查询
    searchEvent(e) {
      if (!app.globalData.store.getters.mobile) {
        return
      }
      this.printing.setData({
        value: this.filterObj.search
      })
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
    },
    resetFilter() {
      this.$refs.searchTimeFilter && this.$refs.searchTimeFilter.concelFilter()
    }
  }
}
</script>
<style scoped>
.haokuaiView {
  margin-top: 190rpx;
}
.btnwtrap {
  border:1px solid  blue;
  border-radius: 8rpx;
  overflow: hidden;
  padding: 0 30rpx 0 0;
}
</style>
