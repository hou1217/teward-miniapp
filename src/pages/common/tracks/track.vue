<template>
    <view class="container">
        <view class="top">
            <view class="top-box1">
                <image class="logo" v-if="list.state === 1" :src="logo1"></image>
                <image class="logo" v-if="list.state === 2 || list.state === 4" :src="logo2"></image>
                <image class="logo" v-if="list.state === 3" :src="logo4"></image>
                <image class="logo" v-if="list.state !== 1 && list.state !== 2 && list.state !== 3 && list.state !== 4" :src="empty"></image>
                <view class="title-box">
                    <view class="title" v-if="list.state === 1">未揽收</view>
                    <view class="title" v-if="list.state === 2 || list.state === 4">运输中</view>
                    <view class="title" v-if="list.state === 3">已签收</view>
                    <!-- <view class="title" wx:if="{{list.state === 4}}">派送中</view> -->
                    <view class="title1" v-if="list.state !== 1 && list.state !== 2 && list.state !== 3 && list.state !== 4">暂无状态</view>
                    <view class="text22">已用{{ list.time }}</view>
                    <view class="text22">
                        <label>{{ info.expressName ? info.expressName + '：' : '运单号：' }}</label>
                        <text>{{ info.billCode }}</text>
                    </view>
                </view>
                <view class="company" @tap="orderDetail">订单详情 ></view>
            </view>
        </view>
        <view class="bottom" v-if="lists.length">
            <view v-for="(item, index) in lists" :key="index">
                <view :class="'time ' + (!index ? 'track-info-top' : '')">
                    <view class="month">{{ item.day }}</view>
                    <view class="hours">{{ item.hour }}</view>
                    <image class="dot1" :src="!index ? dot1 : dot2"></image>
                </view>

                <view :class="'info ' + (!index ? 'info-top' : '')">
                    <view class="info-content">{{ item.desc }}</view>
                </view>
            </view>
        </view>
        <view class="infoEmpty" v-else>暂无物流信息、请到相应物流公司官网查询</view>
    </view>
</template>

<script>
import { orderBillCodeTrack } from '../../../utils/service.js';
import regeneratorRuntime from '../../../libs/regenerator';
import { showToast } from '../../../utils/util.js';
export default {
    data() {
        return {
            dot1: '/static/pages/images/dot1.png',
            dot2: '/static/pages/images/dot2.png',
            logo1: '/static/pages/images/logo1.png',
            logo2: '/static/pages/images/logo2.png',
            logo3: '/static/pages/images/logo3.png',
            logo4: '/static/pages/images/logo4.png',
            empty: 'https://fscdn.zto.com/fs1/M03/F8/64/wKhBFV3TgvWAfBTQAAA_DHcZ_gU690.png',
            info: {
                expressName: false,
                billCode: ''
            },
            //存储billCode、expressNo、tid、expressNo
            list: {
                state: '',
                time: '',
                company: '',
                order: ''
            },
            lists: []
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        uni.setNavigationBarTitle({
            title: '运单跟踪'
        });

        if (options.info) {
            this.setData({
                info: JSON.parse(options.info)
            });
        }

        this.searchData();
    },
    methods: {
        /**
         * 查询运单跟踪数据
         */
        searchData: async function () {
            const info = this.info;
            uni.showLoading({
                title: '加载中...',
                mask: true
            });
            let param = {
                billCode: info.billCode,
                expressNo: info.expressNo
            };
            const res = await orderBillCodeTrack(param);

            try {
                if (res.status) {
                    const _res = res.result;

                    if (_res) {
                        const array = _res.billSearchDto;
                        this.setData({
                            'list.state': _res.status,
                            'list.time': _res.time,
                            'list.company': _res.expressName,
                            'list.order': array === null ? '' : array.billCode,
                            lists: array === null ? [] : array.traces
                        });
                        const list = this.lists;
                        list.forEach((item, i) => {
                            this.lists[i].hour = item.scanDate.slice(11, 16);
                            this.lists[i].day = item.scanDate.slice(5, 10);
                            this.lists[i].desc = item.desc;
                        });
                    }

                    uni.hideLoading();
                    return;
                }

                uni.hideLoading();

                if (res.message !== '暂无该运单号') {
                    showToast(res.message, '/static/pages/images/info_circle.png');
                }
            } catch (e) {
                console.log('查询运单跟踪数据失败：', e);
            }
        },

        // 订单详情
        orderDetail: function () {
            const info = JSON.stringify(this.info);
            uni.navigateTo({
                url: '../orderDetail/orderDetail?isOrder=true&info=' + info
            });
        }
    }
};
</script>
<style>
.top {
    padding-left: 30rpx;
    background-color: #ffffff;
}
.top-box1 {
    position: relative;
    padding: 24rpx 30rpx 20rpx 0;
    border-bottom: 1px solid #e6e6e6;
}
.bottom {
    padding: 30rpx;
    background-color: #ffffff;
}
.logo {
    display: block;
    position: absolute;
    left: 0;
    top: 50%;
    margin-top: -40rpx;
    width: 80rpx;
    height: 80rpx;
}
.title-box {
    display: inline-block;
    margin-left: 108rpx;
    font-size: 28rpx;
    color: #999999;
}
.title {
    color: #ff9515;
    font-size: 32rpx;
}
.title1 {
    font-size: 32rpx;
}
.text22 {
    font-size: 22rpx;
    margin-top: 4rpx;
}
.company,
.btn {
    position: absolute;
    right: 30rpx;
    font-size: 32rpx;
}
.company {
    top: 35%;
    color: #999999;
    font-size: 26rpx;
}
.btn {
    top: 88rpx;
    width: 140rpx;
    height: 48rpx;
    line-height: 44rpx;
    padding: 0;
    color: #0f92f4;
    border: 1px solid #0f92f4;
    background-color: #fff;
}
button::after {
    border: none;
}
.time {
    position: relative;
    display: inline-block;
    width: 119rpx;
    padding-right: 36rpx;
    text-align: right;
    color: #cccccc;
    box-sizing: border-box;
    vertical-align: top;
}
.month {
    line-height: 32rpx;
    font-size: 26rpx;
}
.hours {
    font-size: 20rpx;
}
.infoEmpty {
    padding: 30rpx;
    text-align: center;
    font-size: 26rpx;
    color: #666666;
}
.info {
    position: relative;
    display: inline-block;
    width: calc(100% - 186rpx);
    padding: 0 0 70rpx 34rpx;
    color: #cccccc;
    border-left: 1px solid #cccccc;
}
.info-top {
    color: #ff9515;
}
.info-content {
    line-height: 40rpx;
    font-size: 28rpx;
}
.phone-box {
    display: inline-block;
    color: #0f92f4;
}
.phone {
    width: 20rpx;
    height: 20rpx;
    margin: 0 10rpx;
}
.dot1 {
    position: absolute;
    top: 0;
    right: -15rpx;
    width: 30rpx;
    height: 30rpx;
    z-index: 20;
}
.dot2 {
    position: absolute;
    top: 0;
    right: -12rpx;
    width: 24rpx;
    height: 24rpx;
    z-index: 20;
}
</style>
