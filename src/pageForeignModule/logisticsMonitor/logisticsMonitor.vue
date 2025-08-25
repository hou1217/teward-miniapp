<template>
  <view class="container discountWrap">
    <view class="topBox">
      <view class="staticsWrap">
        <view class="staticone" :class="{ active: tabActive === 1 }" @tap="onChangeTab(1)">
          <view class="num">{{ mountInfo.pendingCount || '-' }}</view>
          <view class="text">待揽收</view>
        </view>
        <view class="staticone" :class="{ active: tabActive === 2 }" @tap="onChangeTab(2)">
          <view class="num">{{ mountInfo.signedCount || '-' }}</view>
          <view class="text">已签收</view>
        </view>
        <view class="staticone" :class="{ active: tabActive === 3 }" @tap="onChangeTab(3)">
          <view class="num redcolor">{{ mountInfo.returnedCount || '-' }}</view>
          <view class="text">退件</view>
        </view>
        <view class="staticone" :class="{ active: tabActive === 0 }" @tap="onChangeTab(0)">
          <view class="num">{{ mountInfo.allCount || '-' }}</view>
          <view class="text">全部</view>
        </view>
      </view>
      <tab-list ref="tabListRef" :timeType="dateType" @refreshFilterTime="refreshFilterTime" @reset="reset"></tab-list>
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
              @expressEvent="expressEvent"
              @afterEvent="afterEvent"
            ></charge-item>
          </block>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无数据"></zto-list-empty>
      </view>
    </mescroll-uni>
    <zto-toast ref="ztoToast"></zto-toast>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import chargeItem from './components/chargeItem/chargeItem'
import { pageSmbOrderApi, getSmbOrderStatApi } from '@/api/logisticsMonitorApi'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import TabList from './components/tabList/tabList'

export default {
  components: {
    TabList,
    MescrollUni,
    chargeItem
  },
  props: {},
  data() {
    return {
      pageName: 'afterSalesList',
      tabActive: 1,
      dateType: 'last_week',
      range: [
        dayjs(new Date())
          .add(-27, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date())
          .add(-1)
          .format('YYYY-MM-DD')
      ],
      pageNum: 1,
      pageSize: 10,
      listData: [],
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
      isBottom: 20,
      platform: '',
      total: 0,
      topH: 248,
      action: null,
      mountInfo: {
        pendingCount: '-', // 待揽收数量
        signedCount: '-', // 已签收数量
        returnedCount: '-', // 退件数量
        allCount: '-' // 全部数量
      }
    }
  },
  watch: {},
  async onLoad(options) {
    const { action } = { ...options }
    this.action = action
    let loginRes = true
    if (action !== 'c_port') {
      loginRes = await this.$handleUserLogin()
    }
    uni.showLoading({
      title: '加载中...',
      mask: true
    })
    this.$nextTick(async () => {
      if (loginRes) {
        await this.handlerSmbOrderSat()
        let tabActive = 1
        const { pendingCount, signedCount, returnedCount, allCount } = this.mountInfo
        if (Number(returnedCount) > 0) {
          tabActive = 3
        } else if (Number(pendingCount) > 0) {
          tabActive = 1
        } else if (Number(signedCount) > 0) {
          tabActive = 2
        } else if (Number(allCount) > 0) {
          tabActive = 0
        }
        this.tabActive = tabActive

        this.mescroll.resetUpScroll()
      } else {
        uni.hideLoading()
      }
    })
  },
  onShow() {
    console.log('this.action', this.action)
    if (this.action !== 'c_port') {
      getApp().globalData.zcatTrack('物流监控页', '管家小程序来源访问量')
    } else {
      getApp().globalData.zcatTrack('物流监控页', 'c端来源访问量')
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
      this.handlerSmbOrderSat()
    },
    async getList() {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const rangeTime = this.range
      const params = {
        pageSize: this.pageSize,
        current: this.pageNum,
        beginTime: `${rangeTime[0]} 00:00:00`,
        endTime: `${rangeTime[1]} 23:59:59`,
        status: this.tabActive
      }
      try {
        const { status, list, total, message } = await pageSmbOrderApi(params)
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
    toDetailEvent(data) {
      console.log('data', data)
    },
    onChangeTab(num) {
      this.tabActive = num
      this.pageNum = 1
      this.handleSearch()
      this.handlerSmbOrderSat()
    },
    // 刷新搜索条件
    handleSearch() {
      this.mescroll.resetUpScroll()
      // this.mescroll.scrollTo(0)
      // this.mescroll.triggerDownScroll()
    },
    refreshFilterTime(val) {
      if (!val) return
      console.log('val===》', val)
      this.$nextTick(() => {
        this.pageNum = 1
        this.range = JSON.parse(JSON.stringify(val.rangeValue))
        this.handleSearch()
        this.handlerSmbOrderSat()
      })
    },
    // 查看物流
    expressEvent(item) {
      console.log('item', item)
      const { billCode, sendMobile, recMobile } = item // 运单号为空不可跳
      if (billCode) {
        uni.navigateTo({
          url: `/pagesPackage/orderWay/index?billCode=${billCode}&expressNo=ZTO&phone=${sendMobile || recMobile}`
        })
      }
    },
    // 发起售后
    afterEvent(item) {
      const { billCode } = item
      if (billCode) {
        uni.navigateTo({
          url: `/my/createAfterSale/createAfterSale?billCode=${billCode}`
        })
      }
    },
    maskedName(data) {
      if (!data) return ''
      const length = data.length
      if (length <= 1) return data // 如果名字长度小于等于2，则直接返回
      if (length === 2) return `${data.substring(0, 1)}*`
      return `${data.substring(0, 1)}*${data.substring(length - 1)}` // 返回前两个字符和后面用*替换的部分
    },
    async handlerSmbOrderSat() {
      const rangeTime = this.range
      const params = {
        beginTime: `${rangeTime[0]} 00:00:00`,
        endTime: `${rangeTime[1]} 23:59:59`
      }
      try {
        const { status, result } = await getSmbOrderStatApi(params)
        if (status) {
          this.mountInfo = result
        }
      } catch (error) {}
    }
  },
  // 分享物流
  onShareAppMessage(options) {
    const shareObj = {
      title: '中通快递管家',
      path: '',
      imgUrl: 'https://fscdn.zto.com/fs21/M00/8D/21/CgRRhWOYR36ANdBgAALfPM5H5Xc441.png'
    }
    if (options.from == 'button') {
      var data = options.target.dataset.text // 上方data-id=shareBtn设置的值
      // 此处可以修改 shareObj 中的内容
      shareObj.title = `运单号：${data.billCode || ''} 寄给[${data.receiveProv} ${this.maskedName(data.receiveName)}]`
      shareObj.path = `/pagesPackage/orderWay/index?billCode=${data.billCode ||
        ''}&expressNo=ZTO&phone=${data.receiveMobile || ''}`
    } else {
      shareObj.path = '/pageForeignModule/logisticsMonitor/logisticsMonitor'
      shareObj.imgUrl = ''
    }
    console.log('shareObj.path', shareObj) // 返回shareObj

    return {
      title: shareObj.title,
      imageUrl: shareObj.imgUrl,
      path: shareObj.path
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
