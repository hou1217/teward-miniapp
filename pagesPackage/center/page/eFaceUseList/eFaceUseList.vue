<template>
    <!-- pagesPackage/center/page/eFaceUseList/eFaceUseList.wxml -->
    <view class="eFaceUseList">
        <view class="viewPrompt" v-if="showViewPrompt">
            <text>面单使用记录仅保留近3个月的数据</text>
            <image src="/static/pages/images/close-ico.png" @tap="closeViewPrompt"></image>
        </view>
        <view class="searchBox">
            <picker mode="date" :value="date" fields="month" class="datePicker" @change="bindDateChange">
                <view>
                    <text>{{ date }}</text>
                    <image src="/static/pages/images/arrow-b.png"></image>
                </view>
            </picker>
            <view>累计使用数量{{ useCount }}</view>
        </view>
        <view class="useListBox">
            <view class="listTr listTitle">
                <view>时间</view>
                <view>使用数量</view>
            </view>
            <view class="noData" v-if="shareDataList.length === 0">暂无使用记录</view>
            <view class="listTr" @tap="toShareUseListDetail(item)" v-for="(item, index) in shareDataList" :key="index">
                <view>{{ item.gmtCreate }}</view>

                <view>
                    <text>{{ item.shareSheetRecordNum || '--' }}</text>
                    <image v-if="item.shareSheetRecordNum" src="/static/pages/images/left-arrow.png"></image>
                </view>
            </view>
        </view>
    </view>
</template>

<script>
// pagesPackage/center/page/eFaceUseList/eFaceUseList.js
import { queryShareSheetNum, setBuriedPoint } from '../../../../utils/service.js';
import { yearMonthDay } from '../../../../utils/util.js';
export default {
    data() {
        return {
            date: '',

            //筛选日期
            shareUserItem: null,

            // 分享的item
            shareDataList: [],

            // 面单记录的list
            // 是否显示页面提示
            showViewPrompt: true,

            useCount: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        let shareUserItem = JSON.parse(options.shareUserItem);
        let date = new Date();
        let params = {
            eventId: '45007'
        };
        this.setData({
            shareUserItem,
            date: yearMonthDay(date).substring(0, 7)
        });
        this.queryShareSheetNum();
        setBuriedPoint(params);
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    /**
     * 生命周期函数--监听页面隐藏
     */
    onHide: function () {},
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {},
    /**
     * 页面相关事件处理函数--监听用户下拉动作
     */
    onPullDownRefresh: function () {},
    /**
     * 页面上拉触底事件的处理函数
     */
    onReachBottom: function () {},
    /**
     * 用户点击右上角分享
     */
    onShareAppMessage: function () {},
    methods: {
        // 关闭页面提示
        closeViewPrompt: function () {
            this.setData({
                showViewPrompt: false
            });
        },

        // 面单使用记录详情
        toShareUseListDetail: function (item) {
            // let item = e.currentTarget.dataset.item;
            let params = {
                time: item.gmtCreate,
                sheetCode: item.sheetCode,
                useUserId: this.shareUserItem.useUserId.toString(),
                shareSheetRecordNum: item.shareSheetRecordNum
            };
            if (item.shareSheetRecordNum) {
                uni.navigateTo({
                    url: `/pagesPackage/center/page/eFaceUseDetail/eFaceUseDetail?detailParams=` + JSON.stringify(params)
                });
            }
        },

        // 查询共享面单使用记录
        queryShareSheetNum: function () {
            queryShareSheetNum({
                shareSheetRecordDto: JSON.stringify({
                    time: this.date,
                    sheetCode: this.shareUserItem.sheetCode,
                    useUserId: this.shareUserItem.useUserId.toString()
                })
            }).then((res) => {
                if (res.status) {
                    let useCount = 0;

                    for (let i = 0; i < res.result.length; i++) {
                        useCount += Number(res.result[i].shareSheetRecordNum || 0);
                    }

                    this.setData({
                        shareDataList: res.result,
                        useCount
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        // 时间选择
        bindDateChange: function (e) {
            let date = e.detail.value;
            this.setData({
                date
            });
            this.queryShareSheetNum();
        }
    }
};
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
    color: #3b95fa;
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
