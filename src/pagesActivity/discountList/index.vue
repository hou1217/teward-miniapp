<template>
  <view class="container discountWrap">
    <view class="topBox">
      <view class="search-wrap" :class="{ isFocus: isFocus }">
        <view class="search-input-wrap">
          <view class="search">
            <image
              class="search-img"
              src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
              mode="aspectFit"
            />
          </view>
          <input
            v-model="search"
            class="search-input"
            :focus="isFocus"
            maxlength="500"
            confirm-type="search"
            placeholder="请输入运单号(多个单号用“;”间隔)"
            :enableNative="false"
            placeholder-style="color: #B3B3B3;"
            @input="validateSearch"
            @confirm="handleSearch"
            @focus="focus"
          />
          <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
              mode="aspectFit"
            />
          </view>
        </view>
        <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
          <text>查询</text>
        </view>
        <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
          <text>取消</text>
        </view>
      </view>

      <tab-list
        ref="tabListRef"
        :selectH="selectH"
        :channelType="channelType"
        :channelName="channelName"
        :settlementType="settlementType"
        :settlementName="settlementName"
        :btnText="btnText"
        :type="dateType"
        :range="range"
        :activeIndex="activeIndex"
        @switchTab="switchTab"
        @selectChannel="selectChannel"
        @selectSettlementType="selectSettlementType"
        @switchTypeByUser="switchTypeByUser"
        @hideDropdownList="hideDropdownList"
        @refreshFilterTime="refreshFilterTime"
        @reset="reset"
      ></tab-list>
      <view class="tableheader">
        <view class="billcode">运单号</view>
        <view class="weight">费用类型</view>
        <view class="weight">结算金额（元）</view>
        <view class="status">结算状态</view>
      </view>
    </view>
    <mescroll-uni
      ref="mescrollRef"
      class="ini-wrapper"
      :page="pageName"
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
      <view v-if="Number(listData.length)" class="tab_list">
        <view class="items_card">
          <block v-for="(item, index) in listData" :key="index">
            <charge-item
              ref="orderItem"
              :item="item"
              :itemIndex="index"
              :range="range"
              @toDetailEvent="toDetailEvent"
            ></charge-item>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <footerAfterSalesAdd ref="footerAfterSalesAdd" :total="total" @exportEvent="exportEvent"></footerAfterSalesAdd>
    <view
      class="tui-dropdownlist-mask"
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import chargeItem from './components/chargeItem/chargeItem'
import { pageQueryStraightChainReconciliationApi } from '@/api/discountApi'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import { showTip } from '@/utils/util'
import tabList from './components/tabList/tabList.vue'
import footerAfterSalesAdd from './components/footerAfterSalesAdd/index.vue'
import exportExcal from '../mixins/exportExcel'

export default {
  components: {
    tabList,
    MescrollUni,
    footerAfterSalesAdd,
    chargeItem
  },
  mixins: [exportExcal],
  props: {},
  data() {
    return {
      pageName: 'afterSalesList',
      isFocus: false,
      search: '',
      activeIndex: -1,
      selectH: 0,
      btnText: '近7天',
      dateType: 'last_week',
      channelType: 999,
      channelName: '结算状态',
      settlementType: -1,
      settlementName: '费用类型',
      range: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      pageNum: 1,
      pageSize: 20,
      listData: [],
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 20 }, // 默认值
        noMoreSize: 5, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      isBottom: 200,
      platform: '',
      isLogin: false,
      currentItem: null,
      isLoading: false,
      total: 0,
      isFistLoading: true,
      topH: 284,
      scene: ''
    }
  },
  watch: {},
  onLoad() {},
  async onShow() {
    // 查询登陆情况
    const res = await this.$handleUserLogin()
    this.isLogin = !!res
    if (this.isLogin) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 500)
    }
  },
  onUnload() {},
  methods: {
    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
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
    getList() {
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      let params = {
        pageSize: this.pageSize,
        pageNum: this.pageNum,
        orderStartDate: `${rangeTime[0]} 00:00:00`,
        orderEndDate: `${rangeTime[1]} 23:59:59`
      }
      if (this.channelType !== 999) params.settlementStatus = this.channelType
      if (this.settlementType !== -1) params.settlementType = this.settlementType
      if (this.search) {
        const billCode = this.search
          .replace(/[;；\r\n]/g, ';')
          .split(';')
          .filter(item => !!item)
          .map(item => item.trim())
        if (billCode.length > 20) {
          showTip('最多查询20条运单')
        }
        params = {
          pageSize: this.pageSize,
          pageNum: this.pageNum,
          orderStartDate: `${rangeTime[0]} 00:00:00`,
          orderEndDate: `${rangeTime[1]} 23:59:59`,
          billCodeList: billCode.slice(0, 20)
        }
      }
      pageQueryStraightChainReconciliationApi(params)
        .then(res => {
          // console.log('----res:', res)
          const result = res.result ? res.result : {}
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
          }
          let list = result.list || []
          const isArr = list && Array.isArray(list)
          list = isArr ? list : []
          this.total = result.total
          uni.hideLoading()
          content = content.concat(list)
          setTimeout(() => {
            this.listData = content
            this.mescroll.endByPage(isArr ? list.length : 0, result.total)
          }, 500)
          if (res && !res.status) {
            this.total = 0
            uni.showToast({
              title: '查询失败',
              icon: 'none'
            })
          }
        })
        .catch(err => {
          uni.showToast({
            title: '查询失败',
            icon: 'none'
          })
          this.total = 0
          uni.hideLoading()
          this.mescroll.endByPage(0, 0)
        })
    },
    toDetailEvent(data) {
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      uni.navigateTo({
        url: `/pagesActivity/discountList/discountBillDetail`
      })
      uni.setStorageSync('billData', JSON.stringify(data))
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {},
    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    focus() {
      this.hideDropdownList()
      this.isFocus = true
    },
    // 清空搜索运单条件
    clearWaybill() {
      this.$nextTick(() => {
        this.search = ''
        this.handleSearch()
      })
    },
    // 取消搜索
    cancelSearch() {
      this.isFocus = false
      this.search = ''
      if (this.search) {
        this.handleSearch()
      }
    },
    // 刷新搜索条件
    handleSearch() {
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    // 切换tab类型
    switchTab(e) {
      this.activeIndex = e
      if (e === 2) {
        if (this.dateType === 'custom') {
          this.selectH = 477 * 2
        } else {
          this.selectH = 44 * 2
        }
      } else if (e === 3) {
        this.selectH = 230 * 2
      } else if (e === 4) {
        this.selectH = 230 * 1.5
      }
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.activeIndex = -1
    },
    // 选择状态
    selectChannel(e) {
      this.$nextTick(() => {
        this.channelName = e.channelName
        this.channelType = e.channel
        this.selectH = e.selectH
        this.handleSearch()
      })
    },
    // 选择费用类型
    selectSettlementType(e) {
      this.$nextTick(() => {
        this.settlementName = e.settlementName
        this.settlementType = e.settlementType
        this.selectH = e.selectH
        this.handleSearch()
      })
    },
    // 切换时间类型
    switchTypeByUser(type) {
      const obj = this.typeFilter(type, this.range, this.selectH)

      this.$nextTick(() => {
        this.selectH = obj.selectH
        this.range = JSON.parse(JSON.stringify(obj.date))
        this.btnText = obj.text
        this.dateType = type
        if (this.dateType !== 'custom') {
          this.handleSearch()
        }
      })
    },
    // 自定义-确定
    refreshFilterTime(val) {
      if (!val) return
      const obj = this.typeFilter(val.type, val.e, val.selectH)
      // console.log('----obj:', obj)
      this.$nextTick(() => {
        this.selectH = 0
        this.btnText = obj.text
        this.range = JSON.parse(JSON.stringify(obj.date))
        this.dateType = val.type
        this.handleSearch()
      })
    },
    typeFilter(type, range, h) {
      const format = 'YYYY-MM-DD'
      const today = new Date()
      let text
      let date = JSON.parse(JSON.stringify(range))
      let selectH = h
      switch (type) {
        case 'today':
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
        case 'last_week':
          selectH = 0
          text = '近7天'
          date = [
            dayjs(new Date())
              .add(-6, 'day')
              .format(format),
            dayjs(new Date())
              .add(-1)
              .format(format)
          ]
          break
        case 'last_month':
          selectH = 0
          text = '近31天'
          date = [
            dayjs(new Date())
              .add(-30, 'day')
              .format(format),
            dayjs(today).format(format)
          ]
          break
        case 'custom':
          selectH = 477 * 2
          if (date[0] && date[1]) {
            const start = date[0].split('-')
            const end = date[1].split('-')
            text = `${start[1]}.${start[2]}-${end[1]}.${end[2]}`
          } else if (date[0] && !date[1]) {
            const start = date[0].split('-')
            text = `${start[1]}.${start[2]}-${start[1]}.${start[2]}`
          } else {
            text = '自定义'
          }
          break
        default:
          {
            selectH = 0
            text = '今天'
            const temp = dayjs(today).format(format)
            date = [temp, temp]
          }
          break
      }
      return { text, date, selectH }
    },
    // 自定义-重置
    reset() {
      this.selectH = 0
      this.btnText = '近7天'
      this.dateType = 'last_week'
      this.range = [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ]
      this.handleSearch()
    },
    exportEvent() {
      let rangeTime = JSON.parse(JSON.stringify(this.range))
      if (Array.isArray(rangeTime) && rangeTime.length === 1) {
        const date = rangeTime[0]
        rangeTime.push(date)
      } else if (Array.isArray(rangeTime) && rangeTime.length !== 2) {
        const temp = dayjs(new Date()).format('YYYY-MM-DD')
        rangeTime = [temp, temp]
      }
      const params = {
        title: '中通优惠寄',
        billCodeList: [],
        orderStartDate: `${rangeTime[0]} 00:00:00`,
        orderEndDate: `${rangeTime[1]} 23:59:59`,
        settlementStatus: this.channelType,
        settlementEndDate: '',
        settlementStartDate: '',
        settlementType: this.settlementType
      }
      this.downLoad(params)
      console.log(this, 'export=====')
    }
  }
}
</script>
<style lang="scss">
.discountWrap {
  .mescroll-safearea {
    height: 100rpx;
  }
}
</style>
<style lang="scss" scoped>
@import './style.scss';
</style>
