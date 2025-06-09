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
    <View class="haokuaiView">
      <zto-hao-kuai ref="hkBannerRef"></zto-hao-kuai>
    </View>
    <print
      id="printing"
      ref="printing"
      hideHasTol
      :print="printFlag"
      :list="list"
      :repeat="repeat"
      :before-date="beforeDate"
      :after-date="afterDate"
      :shop-name="shopName"
      :shop-id="shopId"
      :isLogin="isLogin"
      @more="moreEvent"
      @refreshLogin="onShow"
      @empty="emptyEvent"
      @detail="detailEvent"
      @printer="printerEvent"
      @express="expressEvent"
    ></print>
    <!-- 更多操作 -->
    <moreOperations
      id="moreOperations"
      ref="moreOperations"
      @refresh="refreshEvent"
      @print="repeatEvent"
    ></moreOperations>
    <print-pop
      v-if="printPopVisible"
      ref="printPop"
      :btnList="btnList"
      :print-data="printData"
      :selectIncrement="selectIncrement"
      :isRepeat="isRepeat"
      :isBatchPrint="isBatchPrint"
      :isGetMail="isGetMail"
      :isSafeArea="false"
      @close="closePrintPop"
      @refresh="refreshEvent"
      @refreshIncrement="refreshIncrement"
    ></print-pop>
    <!-- 数据为空时 -->
    <empty v-if="!isLogin" :is-empty="isEmpty"></empty>
    <privacy-pop></privacy-pop>
    <zto-protocol-confirm ref="ztoProtocolConfirm" :pre="pageName"></zto-protocol-confirm>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import searchTimeFilter from '@/components/searchTimeFilter/searchTimeFilter'
import empty from '@/components/empty/empty'
import print from '../components/print/print'
import moreOperations from '@/components/moreOperations/moreOperations'
import PrivacyPop from '@/components/privacyPop/privacyPopup.vue'
import { event } from '@/utils/util'
import printPop from '@/components/print-pop/print-pop.vue'
import ztoHaoKuai from '@/components/zto-hao-kuai/zto-hao-kuai.vue'
import { getPropertiesFromApollo } from '@/api/userInfo'

const today = new Date()
const app = getApp()
export default {
  components: {
    printPop,
    PrivacyPop,
    searchTimeFilter,
    empty,
    print,
    moreOperations,
    ztoHaoKuai
  },
  data() {
    return {
      pageName: 'printed',
      btnList: [
        {
          name: '立即打印',
          event: 'print',
          active: true
        }
      ],
      selectIncrement: null,
      printPopVisible: false,
      printData: [],
      isGetMail: false,
      isRepeat: false,
      isBatchPrint: false,
      isEmpty: true,

      // 列表数据为空时显示提示信息
      printFlag: false,

      repeat: true,
      list: [],
      isLogin: false,
      value: '',
      beforeDate: '',
      afterDate: '',
      shopName: '',
      shopId: '',
      filterObj: {
        isFocus: false,
        search: '',
        activeIndex: 1,
        selectH: 0,
        btnText: '近31天',
        dateType: 'last_month',
        range: [
          dayjs(today)
            .add(-30, 'day')
            .format('YYYY-MM-DD'),
          dayjs(today).format('YYYY-MM-DD')
        ]
      }
    }
  },
  onReady() {
    // 获得组件
    this.moreOperations = this.$refs.moreOperations
    this.printing = this.$refs.printing
    this.searchTime = this.$refs.searchTimeFilter
    this.searchTime.timeChuan({
      date: this.filterObj.range
    })

    this.setData({
      isLogin: !app.globalData.store.getters.mobile
    })
  },
  // 生命周期函数--监听页面加载
  onLoad(options) {
    this.setData({
      isLogin: !app.globalData.store.getters.mobile
    })

    event.on('RESETFILTER', this.resetFilter) // 清空删选
  },
  onShow() {
    // 每次点击进行数据刷新
    const isLogin = !app.globalData.store.getters.mobile

    if (this.isLogin != isLogin) {
      this.refreshList()
      this.setData({
        isLogin
      })
    }
    this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    if (app.globalData.tabbarIndex != 2) {
      this.refreshList()
    }

    app.globalData.tabbarIndex = 2
    this.$refs.hkBannerRef.query()
    this.getOpenPrivacyService()
  },
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    this.printing.onPullDownRefreshEvent()
  },
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    this.printing.onReachBottomEvent()
  },
  // 分享物流
  onShareAppMessage(options) {
    console.log('当前id', options)
    var that = this // 设置转发内容

    var shareObj = {
      title: '订单轨迹',
      path: '路径',
      // 默认是当前页面，必须是以‘/’开头的完整路径
      imgUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png',
      // 转发时显示的图片路径，支持网络和本地，不传则使用当前页默认截图。
      success(res) {
        // 转发成功之后的回调
        if (res.errMsg == 'shareAppMessage:ok') {
        }
      },
      fail() {
        // 转发失败之后的回调
        if (res.errMsg == 'shareAppMessage:fail cancel') {
          // 用户取消转发
        } else if (res.errMsg == 'shareAppMessage:fail') {
          // 转发失败，其中 detail message 为详细失败信息
        }
      },
      complete() {
        // 转发结束之后的回调（转发成不成功都会执行）
      }
    } // 来自页面内的按钮的转发
    if (options.from == 'button') {
      var data = options.target.dataset.text // 上方data-id=shareBtn设置的值
      // 此处可以修改 shareObj 中的内容
      shareObj.title = `运单号：${data.billCode || '暂无'} [${data.sender.sendProvince || ''} ${this.maskedName(
        data.sender.sendMan
      )}]寄给[${data.receiver.recProvince || ''} ${this.maskedName(data.receiver.recMan)}]`
      // data.billCode ? `运单号：${data.billCode}` : '中通快递管家'
      shareObj.path = `/pagesPackage/orderWay/index?billCode=${data.billCode || ''}&expressNo=${data.expressNo ||
        ''}&phone=${data.sendMobile || data.recMobile || ''}`
    } else {
      shareObj.path = '/pages/printed/printed'
    }

    console.log('shareObj.path', shareObj) // 返回shareObj

    // return shareObj;
    return {
      title: shareObj.title,
      imageUrl: shareObj.imgUrl,
      path: shareObj.path
    }
  },
  methods: {
    maskedName(data) {
      if (!data) return ''
      const length = data.length
      if (length <= 1) return data // 如果名字长度小于等于2，则直接返回
      if (length === 2) return `${data.substring(0, 1)}*`
      return `${data.substring(0, 1)}*${data.substring(length - 1)}` // 返回前两个字符和后面用*替换的部分
    },
    refreshIncrement() {
      this.selectIncrement = uni.getStorageSync('selectIncrement') || []
    },
    closePrintPop() {
      this.printPopVisible = false
    },
    changeSearch(e) {
      this.filterObj = {
        ...this.filterObj,
        ...e
      }
      this.$nextTick(() => {
        this.filterObj = JSON.parse(JSON.stringify(this.filterObj))
      })
    },
    // 刷新列表
    refreshList() {
      this.printing = this.$refs.printing
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
    },

    // 订单详情
    detailEvent(e) {
      uni.navigateTo({
        url: `/pagesActivity/printedDetail/printedDetail?list=${encodeURIComponent(JSON.stringify(e.detail.list))}`
      })
    },

    // 查看物流
    expressEvent(e) {
      var expressInfo = e.detail.info // 运单号为空不可跳

      if (expressInfo.billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${expressInfo.billCode}&expressNo=${expressInfo.expressNo ||
            ''}&phone=${expressInfo.sendMobile || expressInfo.recMobile}`
        })
      }
    },

    // 更多操作
    moreEvent(e) {
      this.setData({
        list: [e.detail.list]
      })
      this.moreOperations.onMore({
        ind: e.detail.ind,
        submit: true,
        eface: true,
        repeat: true,
        list: e.detail.list
      })
    },

    // 原单重打
    repeatEvent(e) {
      console.log(e)
      this.printData = e.data
      this.isGetMail = e.isGetMail || false
      this.isBatchPrint = e.isBatchPrint || false
      this.isRepeat = e.isRepeat || false
      this.printPopVisible = true
      // this.printing.handleSureReprintOrder(e)
    },

    // 取消订单
    refreshEvent() {
      this.printing.dataInitialization()
      this.printing.selectNoPrintOrderList()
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

    // 判断列表是否为空
    emptyEvent(e) {
      this.setData({
        isEmpty: e.detail
      })
    },

    // 弹出打印机列表
    printerEvent(e) {
      if (e.detail.devices.length > 1) {
        this.moreOperations.onPrinter(e)
      } else {
        this.moreOperations.onPrinterLink(e)
      }
    },
    resetFilter() {
      this.$refs.searchTimeFilter && this.$refs.searchTimeFilter.concelFilter()
    },
    getOpenPrivacyService() {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.privacy.policy.version'
      }).then(res => {
        if (res.status && res.result) {
          uni.setStorageSync('serverProtocolVersion', res.result)
          this.$refs.ztoProtocolConfirm.initData()
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.haokuaiView {
  margin-top: 190rpx;
}
</style>
