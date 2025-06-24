<template>
  <!-- pagesPackage/center/page/eFaceUseList/eFaceUseList.wxml -->
  <view class="eFaceUseList">
    <view v-if="showViewPrompt" class="viewPrompt">
      <text>面单使用记录仅保留近3个月的数据</text>
      <image
        src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/550a9ab7c5334a609d19e5c376695f95.png"
        @tap="closeViewPrompt"
      ></image>
    </view>
    <view class="searchBox">
      <picker mode="date" :value="date" fields="month" class="datePicker" @change="bindDateChange">
        <view>
          <text>{{ date }}</text>
          <image
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/7549f16aaf1b4342abcd4c7c86769b69.png"
          ></image>
        </view>
      </picker>
      <view>累计使用数量{{ useCount }}</view>
    </view>
    <view class="useListBox">
      <view class="listTr listTitle">
        <view>时间</view>
        <view>使用数量</view>
      </view>
      <view v-if="shareDataList.length === 0" class="noData">暂无使用记录</view>
      <view v-for="(item, index) in shareDataList" :key="index" class="listTr" @tap="toShareUseListDetail(item)">
        <view>{{ item.gmtCreate }}</view>

        <view>
          <text>{{ item.shareSheetRecordNum || '--' }}</text>
          <image
            v-if="item.shareSheetRecordNum"
            src="https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/221290f9ae1b4f80877e9af5713506fd.png"
          ></image>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
// pagesPackage/center/page/eFaceUseList/eFaceUseList.js
import { queryShareSheetNum, queryMiniShareSheetNumApi } from '../../../../utils/service.js'
import { yearMonthDay } from '../../../../utils/util.js'

const app = getApp()
export default {
  data() {
    return {
      date: '',

      // 筛选日期
      shareUserItem: null,

      // 分享的item
      shareDataList: [],

      // 面单记录的list
      // 是否显示页面提示
      showViewPrompt: true,

      useCount: ''
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */ onLoad(options) {
    const shareUserItem = JSON.parse(options.shareUserItem)
    const date = new Date()
    this.setData({
      shareUserItem,
      date: yearMonthDay(date).substring(0, 7)
    })
    this.queryShareSheetNum()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},
  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {},
  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},
  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {},
  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {},
  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {},
  methods: {
    // 关闭页面提示
    closeViewPrompt() {
      this.setData({
        showViewPrompt: false
      })
    },

    // 面单使用记录详情
    toShareUseListDetail(item) {
      // let item = e.currentTarget.dataset.item;
      const params = {
        time: item.gmtCreate,
        sheetCode: item.sheetCode,
        useUserId: this.shareUserItem.useUserId,
        shareSheetRecordNum: item.shareSheetRecordNum,
        siteCode: item.siteCode,
        vendorCode: item.vendorCode,
        shopId: item.shopId,
        eleSheetType: item.eleSheetType
      }
      if (item.shareSheetRecordNum) {
        uni.navigateTo({
          url: `/pagesPackage/center/page/eFaceUseDetail/eFaceUseDetail?detailParams=${JSON.stringify(params)}`
        })
      }
    },

    // 查询共享面单使用记录
    queryShareSheetNum() {
      queryMiniShareSheetNumApi({
        time: this.date,
        eleSheetType: this.shareUserItem.eleSheetType,
        sheetCode: this.shareUserItem.sheetCode,
        shopId: this.shareUserItem.shopId,
        siteCode: this.shareUserItem.siteCode,
        vendorCode: this.shareUserItem.vendorCode,
        useUserId: this.shareUserItem.useUserId,
        expressNo: this.shareUserItem.expressNo
      }).then(res => {
        if (res.status) {
          let useCount = 0

          for (let i = 0; i < res.result.length; i++) {
            useCount += Number(res.result[i].shareSheetRecordNum || 0)
          }

          this.setData({
            shareDataList: res.result,
            useCount
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },

    // 时间选择
    bindDateChange(e) {
      const date = e.detail.value
      this.setData({
        date
      })
      this.queryShareSheetNum()
    }
  }
}
</script>
<style>
/* pagesPackage/center/page/eFaceUseList/eFaceUseList.wxss */

.eFaceUseList .viewPrompt {
  display: flex;
  align-items: center;
  padding: 30rpx;
  justify-content: space-between;
  background: #fef9e8;
}

.viewPrompt {
  font-size: 30rpx;
  color: #333333;
}

.viewPrompt image {
  width: 44rpx;
  height: 44rpx;
}

.searchBox {
  padding: 30rpx;
  background: #fff;
  font-size: 32rpx;
  color: #333;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.searchBox .datePicker view {
  color: #0659ee;
  display: flex;
  align-items: center;
}

.datePicker image {
  width: 34rpx;
  height: 18rpx;
  margin-left: 20rpx;
}

.useListBox {
  background: #fff;
  font-size: 32rpx;
  color: #333;
}

.listTitle {
  color: #999999;
}

.noData {
  padding: 50rpx 30rpx;
  text-align: center;
  font-size: 30rpx;
}

.listTr {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 2rpx solid #e6e6e6;
  padding: 30rpx;
  position: relative;
}

.listTr view {
  width: 30%;
  text-align: center;
}

.listTr view image {
  width: 26rpx;
  height: 32rpx;
  position: absolute;
  right: 40rpx;
  top: 48rpx;
}
</style>
