<template>
    <!-- pages/center/page/eFaceUseDetail/eFaceUseDetail.wxml -->
    <view class="faceUseDetail">
        <view class="useDetailTitle">
            <view>{{ detailParams.time }}</view>
            <view>使用数量{{ detailParams.shareSheetRecordNum }}</view>
        </view>
        <scroll-view :scroll-y="true">
            <view class="useDetailList" v-for="(item, index) in detailList" :key="index">
                <view>{{ item.expressName }}</view>

                <view>
                    <text>{{ item.billCode }}</text>
                    <text class="copy-img" :data-item="item" @tap="copyBillCode"></text>
                </view>
            </view>
        </scroll-view>
        <view class="noMoreData" v-if="showNoDataPrompt">没有更多记录啦：）</view>
    </view>
</template>

<script>
// pages/center/page/eFaceUseDetail/eFaceUseDetail.js
import { queryShareSheetRecord } from '../../../../utils/service.js';
export default {
    data() {
        return {
            detailParams: null,
            // 面单使用详情查询参数
            detailList: [],
            // 面单使用详情列表
            page: 1,
            showNoDataPrompt: false // 没有更多数据时的状态控制
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        let detailParams = JSON.parse(options.detailParams);
        this.setData({
            detailParams
        });
        this.queryShareSheetRecord();
    },
    // 上拉刷新
    onReachBottom: function () {
        let page = this.page;
        let count = this.detailParams.shareSheetRecordNum;
        if (page < Math.ceil(count / 20)) {
            this.setData(
                {
                    page: (page += 1)
                },
                () => {
                    this.queryShareSheetRecord();
                }
            );
        } else {
            this.setData({
                showNoDataPrompt: true
            });
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        // 复制运单号
        copyBillCode: function (e) {
            let billCode = e.currentTarget.dataset.item.billCode;
            uni.setClipboardData({
                data: billCode
            });
        },

        // 查询共享面单使用记录
        queryShareSheetRecord: function () {
            let params = { ...this.detailParams, current: this.page, pageSize: 20 };
            queryShareSheetRecord({
                shareSheetRecordDto: JSON.stringify(params)
            }).then((res) => {
                if (res.status) {
                    let data = this.detailList;
                    data.push(...res.result);
                    this.setData({
                        detailList: data
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        }
    }
};
</script>
<style>
/* pages/center/page/eFaceUseDetail/eFaceUseDetail.wxss */

.useDetailTitle {
    font-size: 32rpx;
    padding: 40rpx 30rpx;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #333;
}

.useDetailList {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #fff;
    padding: 30rpx;
    font-size: 32rpx;
    color: #333;
}

.useDetailList text {
    vertical-align: middle;
}

.noMoreData {
    text-align: center;
    font-size: 30rpx;
    color: #333;
    padding: 30rpx;
}

.copy-img {
    display: inline-block;
    position: relative;
    box-sizing: border-box;
    width: 44rpx;
    height: 44rpx;
    margin-left: 20rpx;
    vertical-align: middle;
}

.copy-img::before {
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    width: 30rpx;
    height: 30rpx;
    border-top: 2rpx solid #ccc;
    border-left: 2rpx solid #ccc;
}

.copy-img::after {
    position: absolute;
    content: '';
    top: 6rpx;
    left: 6rpx;
    width: 28rpx;
    height: 28rpx;
    border: 2rpx solid #ccc;
}
</style>
