<template>
    <view class="container">
        <view class="orderStatus">
            <view class="orderStatusText">
                <view style="font-size: 34rpx; color: #333333; font-weight: 500">提交成功</view>
                <view style="font-size: 28rpx; font-weight: 400; color: #999999; margin-top: 10rpx">等待邀请人确认发货</view>
            </view>
            <image class="trendsImg" src="/static/pages/images/custom/submit_success.png"></image>
        </view>
        <view class="orderMes">
            <view class="orderRow" v-if="!sendCodeAddress">
                <view class="circleText" style="background: #3b95fa">寄</view>
                <view class="addressMes">
                    <view class="name ellipsis-1">{{ sendAddress.sendName + ' ' + sendAddress.sendMobile }}</view>
                    <view class="ellipsis-2" style="margin-top: 14rpx">{{ sendAddress.sendProv + '-' + sendAddress.sendCity + '-' + sendAddress.sendCountry }}</view>
                    <view class="ellipsis-2">{{ sendAddress.sendAddress }}</view>
                </view>
            </view>
            <view class="orderRow">
                <view class="circleText" style="background: #ff8a00">收</view>
                <view class="addressMes">
                    <view class="name ellipsis-1">{{ receiveAddress.receiveName + ' ' + receiveAddress.receiveMobile }}</view>
                    <view class="ellipsis-2" style="margin-top: 14rpx">
                        {{ receiveAddress.receiveProv + '-' + receiveAddress.receiveCity + '-' + receiveAddress.receiveCountry }}
                    </view>
                    <view class="ellipsis-2">{{ receiveAddress.receiveAddress }}</view>
                </view>
            </view>
            <view class="remark">备注：{{ remark ? remark : '' }}</view>
            <view class="inviteMes">
                <view class="inviteName">
                    <view>邀请人：</view>
                    <!-- <view class="grayCircle"></view> -->
                    <image class="grayCircle" :src="inviteMes.avatarUrl" />
                    <view>{{ inviteMes.name }}</view>
                </view>
                <view>提交时间：{{ inviteMes.time }}</view>
            </view>
        </view>
    </view>
</template>

<script>
// pages/deployFunctions/queryOrderNum.js
import { formatTime } from '../../../../utils/util';
const app = getApp();
export default {
    data() {
        return {
            sendAddress: {
                sendProv: '',
                sendCity: '',
                sendCountry: '',
                sendAddress: '',
                sendName: '',
                sendMobile: ''
            },

            receiveAddress: {
                receiveProv: '',
                receiveCity: '',
                receiveCountry: '',
                receiveAddress: '',
                receiveName: '',
                receiveMobile: ''
            },

            remark: '',

            inviteMes: {
                name: '',
                avatarUrl: '',
                time: ''
            },

            sendCodeAddress: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        const orderMes = JSON.parse(decodeURIComponent(options.orderMes));
        const inviter = options.inviter;
        const avatarUrl = decodeURIComponent(options.avatarUrl);
        const sendCodeAddress = parseInt(options.sendCodeAddress);
        const { sendProvince, sendCity, sendCounty, sendAddress, sendMan, sendMobile, recProvince, recCity, recCounty, recAddress, recMan, recMobile, orderdate, remark } = {
            ...orderMes
        };
        this.setData({
            sendAddress: {
                sendProv: sendProvince,
                sendCity,
                sendCountry: sendCounty,
                sendAddress,
                sendName: sendMan,
                sendMobile
            },
            receiveAddress: {
                receiveProv: recProvince,
                receiveCity: recCity,
                receiveCountry: recCounty,
                receiveAddress: recAddress,
                receiveName: recMan,
                receiveMobile: recMobile
            },
            remark,
            sendCodeAddress,
            inviteMes: {
                name: inviter,
                avatarUrl,
                time: formatTime(new Date(orderdate))
            }
        });
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {}
};
</script>
<style>
.orderStatus {
    box-sizing: border-box;
    width: 750rpx;
    height: 215rpx;
    background-color: #ffffff;
    font-size: 30rpx;
    color: #333333;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 36rpx;
}

.orderStatusText {
    width: 510rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    text-align: left;
}
.trendsImg {
    width: 240rpx;
    height: 160rpx;
}

.orderRow {
    width: 750rpx;
    min-height: 200rpx;
    box-sizing: border-box;
    border-bottom: 1rpx solid rgba(230, 230, 230, 1);
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 0 30rpx;
}

.circleText {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    color: #ffffff;
    font-size: 24rpx;
    text-align: center;
}
.orderMes {
    background-color: #ffffff;
    margin-top: 40rpx;
    border-top: 1rpx solid rgba(230, 230, 230, 1);
}

.remark {
    box-sizing: border-box;
    width: 750rpx;
    height: 96rpx;
    line-height: 95rpx;
    font-size: 30rpx;
    color: #333333;
    padding: 0 30rpx;
    border-left: 1px solid rgba(230, 230, 230, 1);
    border-right: 1px solid rgba(230, 230, 230, 1);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.inviteMes {
    border: 1px solid rgba(230, 230, 230, 1);
    box-sizing: border-box;
    padding: 30rpx 30rpx;
    height: 168rpx;
    font-size: 30rpx;
    color: #333333;
}

.inviteName {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    margin-bottom: 14rpx;
}

.grayCircle {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background-color: #cccccc;
    margin-right: 19rpx;
}
.addressMes {
    width: 510rpx;
    margin-left: 30rpx;
    font-size: 30rpx;
    color: #999999;
}

.ellipsis-1 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
}
.name {
    color: #333;
    font-size: 28rpx;
}
.ellipsis-2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
    overflow: hidden;
    word-break: break-all;
    font-size: 24rpx;
}
</style>
