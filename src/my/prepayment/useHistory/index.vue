<template>
  <view class="container">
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
            v-model.trim="search"
            class="search-input"
            :focus="isFocus"
            maxlength="500"
            confirm-type="search"
            placeholder="请输入运单号，多个运单用“；”间隔，最多10个"
            :enableNative="false"
            placeholder-style="color: #B3B3B3;"
            @input="validateSearch"
            @confirm="handleSearch"
            @focus="focus"
          />
          <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
            <image
              class="close-img"
              src="https://fscdn.zto.com/fs41/M02/E4/72/CgRReWPthl-ALSTGAAABK0V0xqc245.png"
              mode="aspectFit"
            />
          </view>
        </view>
        <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
          <text>搜索</text>
        </view>
        <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
          <text>取消</text>
        </view>
      </view>

      <tab-list
        :selectH="selectH"
        :payName="payName"
        :customerCode="customerCode"
        :btnText="btnText"
        :type="dateType"
        :range="range"
        :activeIndex="activeIndex"
        :walletList="walletList"
        @switchTab="switchTab"
        @selectPayType="selectPayType"
        @switchTypeByUser="switchTypeByUser"
        @hideDropdownList="hideDropdownList"
        @refreshFilterTime="refreshFilterTime"
        @reset="reset"
      ></tab-list>
    </view>
    <mescroll-uni
      ref="mescrollRef"
      class="listwrap"
      :page="pageName"
      :up="upOptions"
      :down="downOptions"
      :top="159"
      :safearea="true"
      :showEmpty="false"
      :bottom="isBottom"
      @init="initData"
      @up="upCallback"
      @down="downCallback"
      @emptyclick="emptyclick"
    >
      <view v-if="Number(listData.length)" class="tab_list">
        <view v-for="(item, index) in listData" :key="index" class="items_card" @click="onViewDetail(item)">
          <view class="title"
            ><text class="epliness">{{ item.dealType === 1 ? '加款-' : '扣款-' }}{{ item.dealDesc }}</text>
            <text>￥{{ item.dealType === 1 ? '+' : '-'}}{{ item.dealMoney }}</text>
          </view>
          <view class="billcode epliness">
            <text>余额 ¥{{ item.afterMoney || '-' }} | 账单编号 {{ item.billCode || '-' }}</text>
          </view>
          <view class="billcode">
            <tetx
              >{{ item.dealType === 1 ? '加款网点' : '扣款网点' }} {{ item.deductSide }} | {{ item.businessDate }}</tetx
            >
          </view>
          <view class="torighticon"></view>
        </view>
      </view>
      <view v-else class="tab_list">
        <list-empty>
          <text slot="content">您尚未产生预付款使用明细</text>
        </list-empty>
      </view>
    </mescroll-uni>
    <view
      class="tui-dropdownlist-mask"
      :class="[selectH > 0 ? 'tui-mask-show' : '']"
      @tap.stop="hideDropdownList"
    ></view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import { pageQueryTransactionFlowApi } from '@/api/prepayment/prepayment'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import { filterEmoji, filterSpace } from '@/utils/regExps'
import { showTip } from '@/utils/util'
import tabList from './tabList.vue'
import listEmpty from '../listEmpty'

export default {
  components: {
    tabList,
    MescrollUni,
    listEmpty
  },
  mixins: [],
  props: {},
  data() {
    return {
      pageName: 'buySheetHistory',
      isFocus: false,
      search: '',
      activeIndex: 2,
      selectH: 0,
      btnText: '近7天',
      dateType: 'last_week',
      payName: '',
      customerCode: null,
      siteId: '',
      range: [
        dayjs(new Date())
          .add(-6, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      pageNum: 1,
      pageSize: 5,
      listData: [],
      //  上拉加载配置
      mescroll: null,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
        noMoreSize: 3, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      isBottom: 0,
      isFirstLoad: true,
      walletList: []
    }
  },
  computed: {
    walletNum() {
      let num = 1
      if (this.walletList.length > 0) num = Number(this.walletList.length)
      return num
    }
  },
  watch: {},
  onLoad(option) {
    this.customerCode = option.customerCode
    this.payName = option.name
    const walletList = JSON.parse(option.walletList)
    const walletArray = walletList.map(ele => {
      return {
        name: `${ele.customerName}-${ele.siteName}`,
        customerCode: ele.customerCode,
        siteId: ele.siteId,
        selected: false
      }
    })
    this.walletList = walletArray
    const currentItem = walletList.find(ele => ele.customerCode === option.customerCode)
    this.siteId = currentItem.siteId
    this.payName = `${currentItem.customerName}-${currentItem.siteName}`
  },
  async onShow() {
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes && this.isFirstLoad) {
      uni.showLoading()
      setTimeout(() => {
        this.mescroll && this.mescroll.triggerDownScroll()
      }, 200)
      this.pageNum = 1
      this.getList()
      this.isFirstLoad = false
    }
  },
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
      const params = {
        pageSize: this.pageSize,
        current: this.pageNum,
        businessBeginDate: `${rangeTime[0]} 00:00:00`,
        businessEndDate: `${rangeTime[1]} 23:59:59`,
        customerCode: this.customerCode,
        siteId: this.siteId
      }
      if (this.search) {
        const billCode = this.search
          .replace(/[;；\r\n]/g, ';')
          .split(';')
          .filter(item => !!item)
          .map(item => item.trim())
        if (billCode.length > 10) {
          showTip('最多查询10条运单')
        }
        params.billCodes = billCode.slice(0, 10)
      }

      // console.log('----params:', params)
      pageQueryTransactionFlowApi(params)
        .then(res => {
          uni.hideLoading()
          if (!res.status && res.statusCode === 300) {
            showTip('网络错误，请刷新重试', '', 2000)
            return
          }
          let content = this.listData
          if (this.pageNum === 1) {
            content = []
          }
          let list = res.result.list && Array.isArray(res.result.list) ? res.result.list : []
          list = list.map(item => {
            if (item.describeDate) {
              item.describeDate = dayjs(item.describeDate).format('YYYY-MM-DD HH:mm:ss')
              item.businessDate = dayjs(item.businessDate).format('YYYY-MM-DD HH:mm:ss')
            }
            return { ...item }
          })
          setTimeout(() => {
            this.listData = content.concat(list)
            this.mescroll.endByPage(
              res && res.result.list && Array.isArray(res.result.list) ? res.result.list.length : 0,
              res.result.total
            )
          }, 500)
        })
        .catch(err => {
          uni.hideLoading()
          if (err && (err.statusCode === '300' || err.statusCode === 300)) {
            showTip('网络错误，请刷新重试', '', 2000)
          }
          this.mescroll.endByPage(0, 0)
        })
    },
    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    focus() {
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
      if (e === 1) {
        if (this.dateType === 'custom') {
          this.selectH = 477 * 2
        } else {
          this.selectH = 44 * 2
        }
      } else if (e === 2) {
        this.selectH = 114 * this.walletNum
      }
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.activeIndex = -1
    },
    selectPayType(e) {
      this.$nextTick(() => {
        this.payName = e.payName
        this.customerCode = e.customerCode
        this.selectH = e.selectH
        this.siteId = e.siteId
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
      this.btnText = '近七天'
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
    onViewDetail(item) {
      const detailStr = JSON.stringify(item)
      uni.navigateTo({
        url: `/my/prepayment/prepayUseDetail?detailStr=${detailStr}`
      })
    }
  }
}
</script>
<style lang="scss">
.listwrap {
  .mescroll-uni-warp {
    .mescroll-uni-fixed {
      background: #ffffff !important;
    }
    .mescroll-downwarp {
      background: #ffffff !important;
    }
    .tab_list {
      background: #ffffff !important;
    }
  }
}
</style>
<style lang="scss" scoped>
@import './style.scss';
.items_card {
  position: relative;
  width: 100%;
  padding: 32rpx;
  box-sizing: border-box;
  &::after {
    content: '';
    position: absolute;
    left: 32rpx;
    right: 32rpx;
    bottom: 0;
    height: 1rpx;
    background: #e5e5e5;
  }
  .title {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    font-size: 32rpx;
    font-weight: bold;
    line-height: 40rpx;
    color: #1f2835;
  }
  .billcode {
    font-size: 28rpx;
    line-height: 32rpx;
    color: #999da3;
    margin-top: 20rpx;
  }
  .torighticon {
    position: absolute;
    right: 40rpx;
    top: 50%;
    width: 12rpx;
    height: 12rpx;
    margin-top: 6rpx;
    transform: rotate(45deg);
    border-top: 2rpx solid #c2c4c8;
    border-right: 2rpx solid #c2c4c8;
  }
}
.epliness {
    width: 90%;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }
</style>
