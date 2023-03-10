<template>
  <view class="historywrap">
    <view class="hiscontent">
      <view v-for="(item, index) in applyFaceList" :key="index" class="hisone">
        <view class="histitle">
          <text
            >【{{ item.offlineSheet.siteName }}】 {{ item.offlineSheet.linkName }} {{ item.offlineSheet.linkPhone
            }}{{ item.offlineSheet.linkAddress }}</text
          >
        </view>
        <view class="datehistory">{{ item.offlineSheet.createDate | formatDateChange }} 申请</view>
        <view class="applystate">
          <text v-if="item.offlineSheet.customerCheckFlag === 0" class="appystatus">审核中</text>
          <text v-if="item.offlineSheet.customerCheckFlag === 1" class="appystatusfail">审核失败</text>
          <text v-if="item.offlineSheet.customerCheckFlag === 2" class="appystatussuccess">申请成功</text>
          <view class="lookdetails">
            <text v-if="item.offlineSheet.customerCheckFlag === 1" @click="onApplyAgain(item)">重新申请</text>
            <text @click="onGoDetail(item)">查看详情</text>
          </view>
        </view>
      </view>
    </view>
    <view v-if="!isLoad" class="nomore">没有更多记录了</view>
  </view>
</template>

<script>
import { queryApplyFaceList } from '@/api/applyFaceSheet/applyFaceSheet.api.js'
import { formatTime } from '@/utils/util'

export default {
  filters: {
    formatDateChange(date) {
      if (!date) {
        return ''
      }
      const time = formatTime(new Date(date))
      return time
    }
  },
  data() {
    return {
      applyFaceList: [],
      current: 1,
      pageSize: 12,
      total: 0,
      isFirstLoad: true
    }
  },
  computed: {
    isLoad() {
      return this.total > this.current * this.pageSize
    }
  },

  onLoad() {
    this.queryApplyFaceListFn()
  },
  onShow() {
    if (!this.isFirstLoad) {
      this.current = 1
      this.applyFaceList = []
      this.queryApplyFaceListFn()
    }
    this.isFirstLoad = false
  },
  onReachBottom() {
    if (this.isLoad) {
      this.current++
      this.queryApplyFaceListFn()
    }
  },
  methods: {
    async queryApplyFaceListFn() {
      uni.showLoading()
      const { status, result, message } = await queryApplyFaceList({
        current: this.current,
        pageSize: this.pageSize
      })
      if (status) {
        if (this.current === 1) {
          this.applyFaceList = result.list
        } else {
          this.applyFaceList = [...this.applyFaceList, ...result.list]
        }
        this.total = result.total
      } else {
        uni.showToast({
          title: message,
          icon: 'none'
        })
      }
      uni.hideLoading()
    },
    onGoDetail(item) {
      uni.navigateTo({
        url: `/pagesPackage/applyFaceSheet/applyFaceDetail/applyFaceDetail?sheetId=${item.offlineSheet.id}`
      })
    },
    onApplyAgain(item) {
      uni.navigateTo({
        url: `/pagesPackage/applyFaceSheet/applyFaceSheet?sheetId=${item.offlineSheet.id}`
      })
    }
  }
}
</script>

<style lang="scss">
.historywrap {
  width: 100%;
  padding: 0 20rpx;
  box-sizing: border-box;
  .hiscontent {
    width: 100%;
    padding-top: 20rpx;
    .hisone {
      width: 100%;
      padding: 24rpx;
      box-shadow: border-box;
      margin-bottom: 20rpx;
      background: #ffffff;
      border-radius: 24rpx;
      padding-bottom: 0;
      box-sizing: border-box;
      .histitle {
        width: 100%;
        line-height: 46rpx;
        color: #333333;
        font-size: 32rpx;
        text {
          word-break: break-all;
        }
      }
      .datehistory {
        font-size: 24rpx;
        color: #999999;
        margin-top: 12rpx;
      }
      .applystate {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        margin-top: 24rpx;
        padding: 14rpx 0;
        border-top: 1rpx solid #e6e6e6;
        box-sizing: border-box;
        .appystatus {
          font-size: 28rpx;
          color: #999999;
        }
        .appystatusfail {
          font-size: 28rpx;
          color: #f5242d;
        }
        .appystatussuccess {
          font-size: 28rpx;
          color: #24a906;
        }
        .lookdetails {
          width: 60%;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          text {
            width: 168rpx;
            height: 56rpx;
            line-height: 56rpx;
            border-radius: 28rpx;
            border: 2rpx solid #e6e6e6;
            text-align: center;
            font-size: 24rpx;
            color: #333333;
            margin-left: 16rpx;
          }
        }
      }
    }
  }
  .nomore {
    font-size: 24rpx;
    color: #999999;
    line-height: 32rpx;
    text-align: center;
    margin-top: 32rpx;
  }
}
</style>
