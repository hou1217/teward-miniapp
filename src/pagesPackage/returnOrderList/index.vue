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
    <mescroll-uni
      ref="mescrollRef"
      class="ini-wrapper"
      page="returnOrder"
      :up="upOptions"
      :down="downOptions"
      :top="topH"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view class="totalOrder">共{{ Number(listData.length) }}个订单</view>
      <view v-if="Number(listData.length)" class="tab_list">
        <view class="items_card">
          <block v-for="(item, index) in listData" :key="index">
            <charge-item
              ref="orderItem"
              :item="item"
              @refreshTable="refreshTable"
              @confrimOrder="sureOrder(item)"
            ></charge-item>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <zto-reset-time-picker
      v-if="timePickerVisible"
      :pro="modifySource"
      :order-info="orderInfo"
      @close="closeTimePicker"
      @refresh="refreshTable"
      @confirmModify="confirmModify"
    ></zto-reset-time-picker>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import chargeItem from './component/chargeItem/chargeItem'
import searchTimeFilter from './component/searchTimeFilter'
import { queryAppointmentOrderListApi } from '@/api/logisticsMonitorApi'
import { getPriceApi } from '@/utils/service'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'

const today = new Date()
export default {
  components: {
    MescrollUni,
    searchTimeFilter,
    chargeItem
  },
  // 生命周期函数--监听页面加载
  data() {
    return {
      timePickerVisible: false,
      isEmpty: true,
      timeRange: {},
      isLogin: false,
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
        ],
        shopId: []
      },
      listData: [],
      pageNum: 1,
      pageSize: 10,
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
        noMoreSize: 0, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        auto: false
      },
      topH: 294,
      isBottom: 20,
      orderInfo: {}
    }
  },
  created() {
    this.onLoadClone()
  },
  onShow() {},
  onReady() {},
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage(ops) {},
  methods: {
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    async onLoadClone() {
      const loginRes = await this.$handleUserLogin()
      if (!loginRes) return
      this.mescroll.resetUpScroll()
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },
    closeTimePicker() {
      this.timePickerVisible = false
    },
    changeSearch(e) {
      console.log('-----changeSearch:', e)
      this.filterObj = {
        ...this.filterObj,
        ...e
      }
      this.$nextTick(() => {
        this.filterObj = JSON.parse(JSON.stringify(this.filterObj))
      })
    },
    async getList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const { range, cooperationStatus, shopId, search } = this.filterObj
      const params = {
        billCodeList: [],
        pageSize: this.pageSize,
        current: this.pageNum,
        orderStartDate: `${range[0]} 00:00:00`,
        orderEndDate: `${range[1]} 23:59:59`
      }
      if (cooperationStatus === 1) params.cancelStatus = cooperationStatus
      if (shopId && shopId.length > 0) params.shopIdList = shopId
      if (search) params.billCodeList = [search]

      try {
        const { status, list, total, message } = await queryAppointmentOrderListApi(params)
        if (status) {
          if (list && list.length > 0) {
            let content = this.listData
            if (this.pageNum === 1) {
              content = list
            } else {
              content = content.concat(list)
            }
            setTimeout(() => {
              this.listData = content
              this.mescroll.endBySize(list.length, total)
            }, 500)
          } else {
            this.listData = []
            this.mescroll.endBySize(0, 0)
          }
          this.total = total
        } else {
          this.$refs.ztoToast.open(message)
          this.total = 0
          uni.hideLoading()
          this.mescroll.endBySize(0, 0)
        }
        uni.hideLoading()
      } catch (error) {
        uni.showToast({
          title: '查询失败',
          icon: 'none'
        })
        this.total = 0
        uni.hideLoading()
        this.mescroll.endBySize(0, 0)
      }
    },
    // 时间范围查询
    timeRangeEvent(e) {
      console.log('e', e)
      const { beforeDate, afterDate, shopId, cooperationStatus } = e.detail
      this.filterObj.range = [beforeDate, afterDate]
      this.filterObj.shopId = shopId
      this.filterObj.cooperationStatus = cooperationStatus
      this.pageNum = 1
      this.mescroll.resetUpScroll()
    },
    // 搜索框查询
    searchEvent(e) {
      this.pageNum = 1
      this.mescroll.resetUpScroll()
    },
    resetFilter() {
      this.$refs.searchTimeFilter && this.$refs.searchTimeFilter.concelFilter()
    },
    confrimOrder(data) {
      console.log('data', data)
      const { operatOrder, ...rest } = data
      this.operatOrder = operatOrder
      console.log('this.$refs.confirmDialog', this.$refs.confirmDialog)
      this.$refs.confirmDialog.show(rest)
    },
    refreshTable() {
      this.pageNum = 1
      this.mescroll.resetUpScroll()
    },
    confirmModify() {
      console.log('000')
    },
    async sureOrder(item) {
      const des = await getPriceApi({
        receiveProvince: item.receiver && item.receiver.recProvince,
        receiveCity: item.receiver && item.receiver.recCity,
        receiveDistrict: item.receiver && item.receiver.recCounty,
        sendProvince: item.sender && item.sender.sendProvince,
        sendCity: item.sender && item.sender.sendCity,
        sendDistrict: item.sender && item.sender.sendCounty,
        platformId: 'LocalStore',
        pickupType: item.schedulePickUpTimeRangeType === 1 ? 1 : 2
      })
      if (des && des.status && des.result) {
        const totalFeeCur = des.result.totalFee || 0
        const freightBalance = des.result.freightBalance || 0
        if (totalFeeCur > freightBalance) {
          uni.showModal({
            title: '“优惠寄运费”余额不足',
            content: `钱包“优惠寄运费”余额充足才可打单发货\r\n当前余额￥${freightBalance}`,
            cancelText: '取消',
            confirmText: '去充值',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success: res => {
              if (res.confirm) {
                uni.navigateTo({
                  url: '/pagesActivity/freightRecharge/index'
                })
              } else if (res.cancel) {
              }
            }
          })
          return
        }
      }
      this.modifySource = ''
      this.orderInfo = { ...item, platformId: 'HeadquarterDiscount' }
      this.timePickerVisible = true
    }
  }
}
</script>
<style lang="scss" scoped>
.totalOrder {
  font-size: 24rpx;
  color: #333333;
  line-height: 32rpx;
  width: 100%;
  padding: 0 20rpx 20rpx;
}
</style>
