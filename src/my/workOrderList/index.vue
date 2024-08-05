<template>
  <view class="work-order-list-wrap">
    <view class="work-order-list">
      <view v-for="(item, index) in list" :key="index" class="work-order-col">
        <view class="work-order-col-header">
          <view class="work-order-col-date">{{ item.date }}</view>
          <view class="work-order-col-detail" @tap="goAfterSalesList(item.date)">
            <view class="work-order-col-detail-text">查看我发起的</view>
            <image class="detail-icon" src="https://fscdn.zto.com/fs8/M00/3D/4D/CgRfYWOIHKGALMZzAAACeGi-dyI440.png" />
          </view>
        </view>
        <view class="work-order-col-header PT10">
          <view class="work-order-col-date"></view>
          <view class="work-order-col-detail" @tap="goAfterSalesList(item.date, options.wxRoomId)">
            <view class="work-order-col-detail-text">查看本群工单详情</view>
            <image class="detail-icon" src="https://fscdn.zto.com/fs8/M00/3D/4D/CgRfYWOIHKGALMZzAAACeGi-dyI440.png" />
          </view>
        </view>
        <view class="work-order-num">
          <view class="work-order-num-col">工单总数：{{ item.total }}</view>
          <view v-if="item.total !== 0" class="work-order-num-col">已完结：{{ item.finishNum }}</view>
          <view v-if="item.total !== 0" class="work-order-num-col">处理中：{{ item.processingNum }}</view>
        </view>
        <view class="work-order-num-wrap">
          <view v-for="(item2, index2) in item.list" :key="index2">
            <view v-if="(index2 === 0 || item.isShow) && item2.quantity > 0" class="work-order-num-wrap-col">
              <view>{{ item2.workOrderTypeName }}：{{ item2.quantity }}</view>
              <view v-if="index2 === 0 && item.list.length > 1 && !item.isShow" class="more-btn" @tap="showMore(item)"
                >展开</view
              >
              <view v-if="index2 === 0 && item.list.length > 1 && item.isShow" class="more-btn" @tap="hideMore(item)"
                >收起</view
              >
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>
<script>
import { queryWxRoomDailyQuantityApi } from '@/api/buySheet/buySheet'
import { getWxRoomBoundUserInfoApi } from '@/api/quickRefund/quickRefund'

export default {
  components: {},
  data() {
    return {
      pageSize: 10,
      pageNum: 1,
      orderSource: '',
      groupId: '',
      options: '',
      list: []
    }
  },
  onPullDownRefresh() {
    console.log('onPullDownRefresh============')
    this.pageNum = 1
    this.getList()
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.options = options
    console.log('workList option==============', this.options)
    uni.setNavigationBarTitle({
      title: options.wxRoomName ? `【${options.wxRoomName}】-工单日报` : '工单日报'
    })
    // if (options.comeBackFrom === 'nickName') {
    //   this.goAfterSalesList(options.date)
    // }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    const res = await this.$handleUserLogin()
    if (res) {
      this.getList()
    }
  },
  onShareAppMessage() {
    const title = '点击查看每日工单统计，还可查看详情了解每日工单进度哦~'
    const path = `/pages/index/index?action=${this.options.action}&wxRoomId=${this.options.wxRoomId}&wxRoomName=${this.options.wxRoomName}`
    const imageUrl = 'https://fscdn.zto.com/fs41/M09/3C/A3/CgRRbWaYsfGADFC6AAzAVoZdYOg138.png'
    // title = info.title
    // path = info.path
    // imageUrl = info.imageUrl
    return {
      title,
      path,
      imageUrl
    }
  },
  methods: {
    showMore(item) {
      this.$nextTick(() => {
        this.$set(item, 'isShow', true)
        // this.list[]
      })
    },
    hideMore(item, index) {
      this.$nextTick(() => {
        this.$set(item, 'isShow', false)
      })
    },
    goAfterSalesList(date, groupId) {
      uni.showLoading()
      if (groupId) {
        getApp().globalData.zcatTrack(
          '微信群聊--工单列表--查看本群工单详情',
          this.options.wxRoomName,
          this.options.wxRoomId
        )
      } else {
        getApp().globalData.zcatTrack('微信群聊--工单列表--查看我发起的', this.options.wxRoomName)
      }
      getWxRoomBoundUserInfoApi({
        wxRoomId: this.options.wxRoomId,
        wxRoomName: this.options.wxRoomName
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          if (res.result && res.result.nickName) {
            const range = [date, date]
            uni.navigateTo({
              url: `/my/afterSalesList/index?from=workList&range=${range}&groupId=${groupId || ''}`
            })
          } else {
            uni.navigateTo({
              url: `/my/getRoomNickName/getRoomNickName?action=${this.options.action}&wxRoomId=${
                this.options.wxRoomId
              }&wxRoomName=${this.options.wxRoomName}&date=${date}&groupId=${groupId || ''}`
            })
          }
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    getList() {
      queryWxRoomDailyQuantityApi({
        pageNum: 1,
        pageSize: 100,
        groupId: this.options.wxRoomId
      }).then(res => {
        if (res.status) {
          const list = res.result || []
          list.forEach(item => {
            item.isShow = true
          })
          this.list = list
          uni.stopPullDownRefresh()
        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.PT10 {
  padding-top: 10rpx;
}
.work-order-list-wrap {
  width: 100%;
  height: 100%;
  background-color: #ffffff;
  min-height: 100vh;
  .work-order-list {
    padding-bottom: env(safe-area-inset-bottom);
    .work-order-col {
      padding: 20rpx 30rpx;
      border-bottom: 1rpx solid #ededed;
      .work-order-num {
        font-size: 28rpx;
        padding-top: 10rpx;
        color: #666666;
        display: flex;
        align-items: center;
        .work-order-num-col {
          width: 33.33%;
        }
      }
      .work-order-num-wrap {
        .work-order-num-wrap-col {
          font-size: 32rpx;
          padding-top: 10rpx;
          color: #999999;
          display: flex;
          align-items: center;
          justify-content: space-between;
          .more-btn {
            font-size: 28rpx;
            padding-left: 20rpx;
            color: #333333;
          }
        }
      }
      .work-order-col-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .work-order-col-date {
          font-size: 28rpx;
          color: #333333;
          font-weight: bold;
        }
        .work-order-col-detail {
          display: flex;
          align-items: center;
          .work-order-col-detail-text {
            font-size: 28rpx;
            color: #333333;
          }
          .detail-icon {
            width: 32rpx;
            height: 32rpx;
          }
        }
      }
    }
  }
}
</style>
