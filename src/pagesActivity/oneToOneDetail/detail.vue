<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-10-14 13:44:23
-->
<template>
  <view class="container">
    <view class="tab">
      <view class="head-info">
        <view class="head-info-icon">
          <image
            mode="scaleToFill"
            class="avatar-null"
            src="https://fscdn.zto.com/fs41/M07/64/EC/CgRReWdjrDWAGI3SAAALzLxm_0Q013.png"
          ></image>
        </view>
        <view class="list-item__right">
          <view class="list-item__right-top">
            <view class="shop-name van-ellipsis">{{ receiveMobile }}</view>
            <view class="refund-status">({{ shopName }})</view>
          </view>
          <view class="list-item__right-bottom martop">
            <view class="promotion">绑定的店铺数：</view>
            <view class="promotion-code">{{ receiveShopCount }}</view>
          </view>
        </view>
      </view>
      <view class="time-box">
        <view class="order">
          订单量明细
        </view>
        <view class="time" @tap="uptime">
          <span class="time-txt">
            {{ rangeName }}
          </span>
          <image
            class="name-right-arrow"
            :src="
              timeAlertShow
                ? 'https://fscdn.zto.com/fs41/M06/9A/C9/CgRRbWdD47-AHcXkAAAEdrF2ePQ474.png'
                : 'https://fscdn.zto.com/fs41/M06/9A/59/CgRRbWdD3nKAR8_wAAACivW_n14252.png'
            "
            alt=""
            mode="scaleToFill"
          />
        </view>
      </view>
    </view>
    <mescroll-uni
      ref="mescrollRef"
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
      <view v-if="Number(myInviteList.length)" class="tab_list">
        <!-- 内容布局 -->
        <view class="items_card">
          <view class="item-box-title">
            <view class="item-box-time">日期</view>
            <view class="item-box-count">活动单量</view>
          </view>
          <view v-for="(item, index) in myInviteList" :key="index" class="item-box">
            <view class="item-box-time">{{ item.time }}</view>
            <view class="item-box-count">{{ item.activityOrderCount }}</view>
          </view>
        </view>
      </view>
      <view v-else class="tab_list">
        <zto-list-empty emptyText="暂无记录"></zto-list-empty>
      </view>
    </mescroll-uni>

    <view
      class="tui-dropdownlist"
      :class="[selectH > 0 ? 'tui-dropdownlist-show' : '']"
      :style="{ height: selectH + 'rpx' }"
    >
      <datetime-picker
        v-model="rangeValue"
        type="daterange"
        :dateType="'custom'"
        @maskClick="maskClick"
        @input="refreshFilterTime"
        @reset="reset"
      />
    </view>
  </view>
</template>

<script>
import dayjs from 'dayjs'
import datetimePicker from '@/components/kdgj-date-time-picker/datetime-picker/datetime-picker'
import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import ztoListEmpty from '@/components/zto-list-empty/zto-list-empty'
import { otomListAccountOrderApi } from '@/api/shopVersion'

const format = 'YYYY-MM-DD'
export default {
  components: { MescrollUni, ztoListEmpty, datetimePicker },
  data() {
    return {
      pageName: 'afterSalesList',
      //  上拉加载配置
      mescroll: null,
      topH: 140,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 10 }, // 默认值
        noMoreSize: 9, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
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
      myInviteList: [],
      pageNum: 1,
      pageSize: 10,
      options: null,
      isLoading: true,

      timeAlertShow: false,
      mobile: '18838004155',
      username: '滑红波',
      shopCount: '10',
      rangeValue: [
        dayjs(new Date())
          .add(-30, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date()).format('YYYY-MM-DD')
      ],
      isFistLoading: true,

      receiveUserId: '',
      receiveShopCount: '',
      shopName: '',
      receiveMobile: '',

      selectH: 0,
      rangeName: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.receiveUserId = options.receiveUserId ? options.receiveUserId : ''
    this.shopName = options.shopName ? options.shopName : ''
    this.receiveMobile = options.receiveMobile ? options.receiveMobile : ''
    this.receiveShopCount = options.receiveShopCount ? options.receiveShopCount : ''
    this.options = options
    uni.hideShareMenu()
    this.rangeName = this.handleTimeForm(this.rangeValue)
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    const isLogin = await this.$handleUserLogin()
    if (isLogin && this.isFistLoading) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })

      setTimeout(() => {
        this.mescroll && this.mescroll.scrollTo(0)
        this.mescroll && this.mescroll.triggerDownScroll()
        this.isFistLoading = false
      }, 200)
    }
  },
  onShareAppMessage() {},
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
    /**
     *  邀请接口
     */
    handleSearch() {
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    getList() {
      const { rangeValue } = this
      const startTime = new Date(rangeValue[0].replace(/-/g, '/')).getTime()
      const endDate = new Date(rangeValue[1].replace(/-/g, '/')).getTime()
      const params = {
        // current: this.pageNum,
        // pageSize: this.pageSize,
        receiveUserId: this.receiveUserId,
        startDate: startTime,
        endDate
      }
      otomListAccountOrderApi(params)
        .then(res => {
          let content = this.myInviteList
          if (this.pageNum === 1) {
            content = []
          }
          const result = res.result ? res.result : {}
          let list = result.list ? result.list : []
          list = list.map(el => {
            return { ...el, time: dayjs(el.statDate).format('YYYY-MM-DD'), activityOrderCount: el.shopOrderCount }
          })
          setTimeout(() => {
            this.myInviteList = content.concat(list)
            // this.mescroll.endByPage(list.length, result.pageCount)
            this.mescroll.endByPage(0, 0)
            this.isLoading = false
            uni.hideLoading()
          }, 300)
        })
        .catch(err => {
          uni.hideLoading()
          this.isLoading = false
          this.mescroll.endByPage(0, 0)
        })
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {},
    uptime() {
      this.selectH = 477 * 2
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
    },
    refreshFilterTime(e) {
      console.log('----refreshFilterTime:', e)
      if (!e || e.length < 2) {
        return
      }
      this.rangeName = this.handleTimeForm(e)
      this.hideDropdownList()
      setTimeout(() => {
        this.handleSearch()
      }, 200)
    },
    handleTimeForm(e) {
      const start = e[0].split('-')
      const end = e[1].split('-')
      const text = `${start[1]}/${start[2]}-${end[1]}/${end[2]}`
      console.log('------handleTimeForm:', text)
      return text
    },
    reset() {
      this.rangeValue = [
        dayjs(new Date())
          .add(-30, 'day')
          .format('YYYY-MM-DD'),
        dayjs(new Date()).format('YYYY-MM-DD')
      ]
      this.rangeName = this.handleTimeForm(this.rangeValue)
      this.hideDropdownList()
      setTimeout(() => {
        this.handleSearch()
      }, 200)
    }
  }
}
</script>
<style lang="scss" scoped>
.time {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  .time-txt {
    // width: 340rpx;
    font-size: 24rpx;
  }
  ::v-deep {
    .uni-date-editor .uni-date-editor--x .uni-date-x .icon-calendar {
      display: none;
    }
    .icon-calendar {
      display: none;
    }
    .uni-date__x-input {
      font-size: 24rpx !important;
    }
    .uni-date-x--border {
      border: none;
    }
    .uni-date-x {
      background-color: transparent !important;
      .icon-calendar {
        display: none;
      }
      .uni-date__x-input {
        line-height: initial;
        height: auto;
        font-size: 24rpx !important;
      }
    }
  }
}
@import './style.scss';
</style>
