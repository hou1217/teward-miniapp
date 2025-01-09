<template>
  <view v-if="obj" class="work-order-list-wrap">
    <view class="date">
      <picker mode="date" :value="date" :start="startDate" :end="endDate" @change="bindDateChange">
        <view class="picker-area">
          <view class="date-text">{{ date }}</view>
          <image class="point-image" src="https://fscdn.zto.com/fs41/M02/56/C0/CgRRbWa96GCAbnW7AAABXtpnVsE200.png" />
        </view>
      </picker>
    </view>
    <view class="work-order-num">
      <view class="work-order-num-info">
        <view class="work-order-num-col">
          <view class="work-order-num-title">工单总数</view>
          <view class="work-order-num-wrap">
            <view class="work-order-num-number">{{ obj.total }}</view>
          </view>
        </view>
        <view class="work-order-num-col" @tap="goAfterSalesList('third_finish', options.wxRoomId)">
          <view class="work-order-num-title">已完结</view>
          <view class="work-order-num-wrap"
            ><view class="work-order-num-number">{{ obj.finishNum }}</view>
            <image
              v-if="grayForWxRoomWorkOrderStatistics"
              class="right-icon"
              src="https://fscdn.zto.com/fs41/M04/57/BC/CgRRbWa98IGAUHKDAAABmUVyG_E585.png"
          /></view>
        </view>
        <view class="work-order-num-col" @tap="goAfterSalesList('third_processing', options.wxRoomId)">
          <view class="work-order-num-title">处理中</view>
          <view class="work-order-num-wrap"
            ><view class="work-order-num-number">{{ obj.processingNum }}</view>
            <image
              v-if="grayForWxRoomWorkOrderStatistics"
              class="right-icon"
              src="https://fscdn.zto.com/fs41/M04/57/BC/CgRRbWa98IGAUHKDAAABmUVyG_E585.png"
          /></view>
        </view>
      </view>
      <view class="btn-list">
        <view class="btn-list-col" @tap="goAfterSalesList('mine', options.wxRoomId)">
          <image class="btn-image" src="https://fscdn.zto.com/fs8/M05/1E/B8/CgRUnWa99SKAWVaIAAAFXW1PeOk627.png" />
          <view class="btn-text">本群工单详情</view>
        </view>
        <view class="btn-list-col" @tap="goAfterSalesList('mine')">
          <image class="btn-image" src="https://fscdn.zto.com/fs41/M02/58/33/CgRRbWa99SKAKwGtAAAF33UCmU8253.png" />
          <view class="btn-text">我发起的</view>
        </view>
      </view>
    </view>
    <view class="work-order-type">
      <view class="work-order-type-header">
        <view class="work-order-type-left"
          >拦截工单: {{ obj.interceptWorkOrder ? obj.interceptWorkOrder.totalNum || 0 : 0 }}</view
        >
        <view class="work-order-type-right" @tap="goAfterSalesList('intercept', options.wxRoomId)">
          <view class="work-order-type-right-text">查看详情</view>
          <image class="right-icon" src="https://fscdn.zto.com/fs41/M04/57/BC/CgRRbWa98IGAUHKDAAABmUVyG_E585.png" />
        </view>
      </view>
      <view class="work-order-sub-type">拦截类型: 退回寄件人、退回寄件网点、改地址 </view>
      <view class="work-order-sub-type"
        >拦截成功: {{ obj.interceptWorkOrder ? obj.interceptWorkOrder.successNum || 0 : 0 }}
      </view>
      <view class="work-order-sub-type"
        >拦截失败: {{ obj.interceptWorkOrder ? obj.interceptWorkOrder.failNum || 0 : 0 }}
      </view>
      <view class="work-order-sub-type"
        >拦截中: {{ obj.interceptWorkOrder ? obj.interceptWorkOrder.interceptingNum || 0 : 0 }}
      </view>
      <view class="work-order-sub-type"
        >其他状态: {{ obj.interceptWorkOrder ? obj.interceptWorkOrder.otherNum || 0 : 0 }}
      </view>
    </view>
    <view class="work-order-type">
      <view class="work-order-type-header">
        <view class="work-order-type-left"
          >理赔工单: {{ obj.claimWorkOrder ? obj.claimWorkOrder.totalNum || 0 : 0 }}</view
        >
        <view class="work-order-type-right" @tap="goAfterSalesList('claim', options.wxRoomId)">
          <view class="work-order-type-right-text">查看详情</view>
          <image class="right-icon" src="https://fscdn.zto.com/fs41/M04/57/BC/CgRRbWa98IGAUHKDAAABmUVyG_E585.png" />
        </view>
      </view>
      <view class="work-order-sub-type">理赔类型: 理赔短少、理赔破损、理赔丢失 </view>
      <view class="work-order-sub-type"
        >理赔核实中: {{ obj.claimWorkOrder ? obj.claimWorkOrder.verifyingNum || 0 : 0 }}
      </view>
      <view class="work-order-sub-type"
        >已确认理赔: {{ obj.claimWorkOrder ? obj.claimWorkOrder.confirmedNum || 0 : 0 }}</view
      >
      <view class="work-order-sub-type">已打款: {{ obj.claimWorkOrder ? obj.claimWorkOrder.paymentNum || 0 : 0 }}</view>
      <view class="work-order-sub-type">已完结: {{ obj.claimWorkOrder ? obj.claimWorkOrder.finishNum || 0 : 0 }}</view>
    </view>
    <view class="work-order-type">
      <view class="work-order-type-header">
        <view class="work-order-type-left"
          >其他工单: {{ obj.otherWorkOrder ? obj.otherWorkOrder.totalNum || 0 : 0 }}</view
        >
        <view class="work-order-type-right" @tap="goAfterSalesList('other', options.wxRoomId)">
          <view class="work-order-type-right-text">查看详情</view>
          <image class="right-icon" src="https://fscdn.zto.com/fs41/M04/57/BC/CgRRbWa98IGAUHKDAAABmUVyG_E585.png" />
        </view>
      </view>
      <view class="work-order-sub-type"
        >其他工单类型:
        查询货物重量、核实签收未收到、派件上门、催件、客户收到提供底单、修改收件人联系电话、取消改地址、获取取件码、取消退回、运单查限发、做揽收记录、更改到付/代收金额、取消更改到付/代收金额、催揽收、取消改号码、弃件、暂停售后</view
      >
      <view class="work-order-sub-type">已完结: {{ obj.otherWorkOrder ? obj.otherWorkOrder.finishNum || 0 : 0 }}</view>
      <view class="work-order-sub-type"
        >处理中: {{ obj.otherWorkOrder ? obj.otherWorkOrder.processingNum || 0 : 0 }}</view
      >
    </view>
    <view v-if="mfaGrayV3 && isActivityWitch" class="activity">
      <image
        class="activity-img"
        src="https://fscdn.zto.com/fs8/M05/B5/42/CgRfYWOiZ5uAEN8hAABcqwuWkCc604.png"
        mode="widthFix"
        @tap.stop="goLottery"
      ></image>
      <view class="join-close" @tap.stop="closedBanner">
        <image
          class="join-close-img"
          src="https://fscdn.zto.com/pubucket/dfs1407360564386406401/named/3beb64cb260d47c08965d16107e25278.png"
          mode="widthFix"
        ></image>
      </view>
    </view>
  </view>
</template>
<script>
import { queryWxRoomWorkOrderStatisticsApi } from '@/api/buySheet/buySheet'
import { getWxRoomBoundUserInfoApi } from '@/api/quickRefund/quickRefund'
import { yearActivitySwitch } from '@/utils/mixins/yearActivitySwitch'

export default {
  components: {},
  mixins: [yearActivitySwitch],
  data() {
    return {
      date: '',
      startDate: '',
      endDate: '',
      pageSize: 10,
      pageNum: 1,
      orderSource: '',
      groupId: '',
      options: '',
      list: [],
      obj: null,
      isLogin: false,
      grayForWxRoomWorkOrderStatistics:
        getApp().globalData.store.getters.grayMap &&
        getApp().globalData.store.getters.grayMap.grayForWxRoomWorkOrderStatistics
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
  async onLoad(options) {
    this.options = options
    console.log('workList option==============', this.options)
    uni.setNavigationBarTitle({
      title: options.wxRoomName ? `【${options.wxRoomName}】-工单日报` : '工单日报'
    })
    const res = await this.$handleUserLogin(false)
    if (res) {
      await this.getActivityBase()
      this.getList()
    }
    // if (options.comeBackFrom === 'nickName') {
    //   this.goAfterSalesList(options.date)
    // }
  },
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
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
    bindDateChange(e) {
      console.log('bindDateChange===', e)
      this.date = e.detail.value
      const obj = this.list.filter(item => item.date === this.date)
      console.log('obj===', obj)
      this.obj = obj[0]
    },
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
    goAfterSalesList(type, groupId) {
      const range = [this.date, this.date]
      if (type === 'third_finish' || type === 'third_processing') {
        if (!this.grayForWxRoomWorkOrderStatistics) return
      }
      uni.showLoading()
      if (groupId) {
        if (type) {
          getApp().globalData.zcatTrack('微信群聊--工单列表--查看详情', this.options.wxRoomName, type)
        } else {
          getApp().globalData.zcatTrack(
            '微信群聊--工单列表--查看本群工单详情',
            this.options.wxRoomName,
            this.options.wxRoomId
          )
        }
        uni.navigateTo({
          url: `/my/afterSalesList/index?from=workList&type=${type || ''}&range=${range}&groupId=${groupId || ''}`
        })
        return
      }
      getApp().globalData.zcatTrack('微信群聊--工单列表--查看我发起的', this.options.wxRoomName)

      getWxRoomBoundUserInfoApi({
        wxRoomId: this.options.wxRoomId,
        wxRoomName: this.options.wxRoomName
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        if (res.status) {
          if (res.result && res.result.nickName) {
            uni.navigateTo({
              url: `/my/afterSalesList/index?from=workList&type=${type || ''}&range=${range}&groupId=${groupId || ''}`
            })
          } else {
            uni.navigateTo({
              url: `/my/getRoomNickName/getRoomNickName?action=${this.options.action}&wxRoomId=${
                this.options.wxRoomId
              }&wxRoomName=${this.options.wxRoomName}&type=${type || ''}&date=${this.date}&groupId=${groupId || ''}`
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
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      queryWxRoomWorkOrderStatisticsApi({
        pageNum: 1,
        pageSize: 100,
        groupId: this.options.wxRoomId
      }).then(res => {
        uni.hideLoading({
          noConflict: true
        })
        uni.stopPullDownRefresh()
        if (res.status) {
          const list = res.result || []
          this.startDate = list[res.result.length - 1].date
          this.endDate = list[0].date
          this.list = list
          this.obj = list[0]
          this.date = list[0].date
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none'
          })
        }
      })
    },
    closedBanner() {
      this.$nextTick(() => {
        this.isActivityWitch = !this.isActivityWitch
      })
    },
    goLottery() {
      // if (!this.isLogin) return
      const lastPage = getCurrentPages()[getCurrentPages().length - 2]
      if (
        lastPage &&
        (lastPage.route === 'pagesActivity/yearActivity/index' ||
          (lastPage.$page && lastPage.$page.fullPath === '/pagesActivity/yearActivity/index'))
      ) {
        uni.navigateBack({
          delta: 1
        })
        return
      }
      uni.navigateTo({
        url: `${this.$urls.YEARACTIVITY}?source=2`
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
  height: 100%;
  background-color: #f5f8fc;
  padding: 20rpx;
  .work-order-type {
    border-radius: 20rpx;
    background: #ffffff;
    margin-top: 20rpx;
    padding: 32rpx 28rpx;
    .work-order-sub-type {
      padding-top: 16rpx;
      font-size: 24rpx;
      color: #999da3;
      //超出隐藏
      overflow-x: hidden;
      //溢出显示
      text-overflow: ellipsis;
      //文本一行不换行直到遇到换行符
      white-space: nowrap;
    }
    .work-order-type-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12rpx;
      .work-order-type-left {
        font-size: 32rpx;
        font-weight: 600;
        color: #1f2835;
      }
      .work-order-type-right {
        display: flex;
        align-items: center;
        .work-order-type-right-text {
          font-size: 24rpx;
          color: #232b3a;
          padding-right: 8rpx;
        }
        .right-icon {
          width: 28rpx;
          height: 28rpx;
        }
      }
    }
  }
  .date {
    padding-bottom: 20rpx;
    display: flex;
    .picker-area {
      display: flex;
      align-items: center;
      padding: 6rpx 28rpx;
      background-color: #ffffff;
      border-radius: 48rpx;
      .date-text {
        font-size: 28rpx;
        color: #576176;
        padding-right: 12rpx;
      }
      .point-image {
        width: 18rpx;
        height: 18rpx;
      }
    }
  }
  .work-order-num {
    border-radius: 20rpx;
    background: #ffffff;
    .btn-list {
      padding: 24rpx 32rpx 30rpx 32rpx;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      .btn-list-col {
        display: flex;
        align-items: center;
        padding-left: 32rpx;
        .btn-image {
          width: 28rpx;
          height: 28rpx;
          margin-right: 12rpx;
        }
        .btn-text {
          font-size: 28rpx;
          color: #006aff;
        }
      }
    }
    .work-order-num-info {
      margin: 0 28rpx;
      padding: 42rpx 0;
      border-bottom: 1rpx solid #ebeced;
      display: flex;
      align-items: center;
      .work-order-num-col {
        width: 33.33%;
        .work-order-num-title {
          font-size: 24rpx;
          color: #5c626c;
          padding-bottom: 16rpx;
        }
        .work-order-num-wrap {
          font-size: 46rpx;
          font-weight: bold;
          color: #232b3a;
          display: flex;
          align-items: center;
          .right-icon {
            width: 28rpx;
            height: 28rpx;
            margin-left: 4rpx;
          }
        }
      }
    }
  }
}
.activity {
  width: 203rpx;
  height: 120rpx;
  position: fixed;
  right: 20rpx;
  bottom: 160rpx;
  z-index: 99;
  .activity-img {
    width: 203rpx;
    height: 93rpx;
    margin-top: 30rpx;
  }
  .join-close {
    // background: rgba($color: #000000, $alpha: 0.3);
    position: absolute;
    top: 0;
    right: 0;
    width: 24rpx;
    height: 24rpx;
    border-radius: 12rpx;
    .join-close-img {
      width: 100%;
      height: 100%;
    }
    // background: url('https://fscdn.zto.com/fs21/M01/C5/5A/CgRRhWORzr-ADVRcAAACBcIKhHY573.png') no-repeat center;
    // background-size: 100% 100%;
  }
}
</style>
