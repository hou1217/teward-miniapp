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
            <view v-if="shopName" class="refund-status">({{ shopName }})</view>
          </view>
          <view class="list-item__right-bottom martop">
            <view class="promotion">绑定的店铺数：</view>
            <view class="promotion-code">{{ receiveShopCount || '-' }}</view>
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
    <view v-if="Number(myInviteList.length)" class="tab_list">
      <!-- 内容布局 -->
      <view class="items_card">
        <view class="item-box-title">
          <view class="item-box-time">日期</view>
          <view class="item-box-count">活动单量</view>
        </view>
        <view v-for="(item, index) in myInviteList" :key="index" class="item-box">
          <view class="item-box-time">{{ item.statDate }}</view>
          <view class="item-box-count">{{ item.shopOrderCount }}</view>
        </view>
      </view>
    </view>
    <view v-else class="tab_list marginTop">
      <zto-list-empty emptyText="暂无记录"></zto-list-empty>
    </view>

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
// import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import ztoListEmpty from '@/components/zto-list-empty/zto-list-empty'
import { otomListAccountOrderApi } from '@/api/shopVersion'

export default {
  components: { ztoListEmpty, datetimePicker },
  data() {
    return {
      pageName: 'afterSalesList',
      myInviteList: [],
      options: {},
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
      this.getList()
    }
  },
  onShareAppMessage() {},
  methods: {
    getList() {
      const { rangeValue } = this
      const startTime = new Date(rangeValue[0].replace(/-/g, '/')).getTime()
      const endDate = new Date(rangeValue[1].replace(/-/g, '/')).getTime()
      const params = {
        receiveUserId: this.receiveUserId,
        startDate: startTime,
        endDate
      }
      otomListAccountOrderApi(params)
        .then(res => {
          if (res.status) {
            let list = res.result ? res.result : []
            list = list.map(el => {
              return { ...el, statDate: dayjs(el.statDate).format('YYYY-MM-DD'), shopOrderCount: el.shopOrderCount }
            })
            this.myInviteList = list
            this.isLoading = false
            uni.hideLoading()
            return
          }
          uni.hideLoading()
          this.isLoading = false
          showTip(res.message || '网络异常，请稍后重试', '', 2000)
        })
        .catch(err => {
          uni.hideLoading()
          this.isLoading = false
          showTip(err.message || '网络异常，请稍后重试', '', 2000)
        })
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {},
    uptime() {
      this.timeAlertShow = true
      this.selectH = 477 * 2
    },
    // 点击阴影-下拉窗消失
    hideDropdownList() {
      this.selectH = 0
      this.timeAlertShow = false
    },
    refreshFilterTime(e) {
      if (!e || e.length < 2) {
        return
      }
      this.rangeName = this.handleTimeForm(e)
      this.hideDropdownList()
      setTimeout(() => {
        this.getList()
      }, 200)
    },
    handleTimeForm(e) {
      const start = e[0].split('-')
      const end = e[1].split('-')
      const text = `${start[1]}/${start[2]}-${end[1]}/${end[2]}`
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
        this.getList()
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
