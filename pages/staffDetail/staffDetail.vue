<template>
    <block>
        <view class="staff-info">
            <image class="staff-bg" src="/static/pages/images/staff-bg.png" />
            <view class="avatar-name">
                <image class="avatar-big" src="/static/pages/images/staff-big.png" />
                <text class="name">{{ staffName }}</text>
            </view>
        </view>

        <view class="content">
            <view class="cell">
                <text class="label">手机号</text>
                <text class="value" style="color: #0699EE" :data-value="staffMobile" @tap.stop.prevent="makePhoneCallEvent(staffMobile)">{{ staffMobile }}</text>
            </view>

            <view class="cell">
                <text class="label">工号</text>
                <text class="value">{{ staffCode }}</text>
            </view>

            <view class="cell">
                <text class="label">网点名称</text>
                <text class="value">{{ staffSiteName }}</text>
            </view>
        </view>
    </block>
</template>

<script>
import { makePhoneCall } from '../../utils/util.js'
export default {
    data() {
        return {
            staffCode: '',
            staffName: '',
            staffMobile: '',
            staffSiteName: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        this.setData({
            staffCode: decodeURIComponent(options.staffCode),
            staffName: decodeURIComponent(options.staffName),
            staffMobile: decodeURIComponent(options.staffMobile),
            staffSiteName: decodeURIComponent(options.staffSiteName)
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
    methods: {
        makePhoneCallEvent(value) {
			makePhoneCall(value)
        }
    }
};
</script>
<style>
.staff-info {
    height: 276rpx;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
}

.staff-bg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 276rpx;
}

.avatar-name {
    position: absolute;
    top: 35rpx;
    left: 0;
    right: 0;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.avatar-big {
    width: 140rpx;
    height: 140rpx;
}

.name {
    color: #fff;
    font-size: 34rpx;
    margin-top: 10rpx;
}

.content {
    box-shadow: 0 0 7rpx 1rpx #e6e6e6 inset;
    background: #fff;
}

.cell {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 88rpx;
    padding: 0 30rpx;
    background: #fff;
}

.cell .label {
    display: flex;
    align-items: center;
    font-size: 30rpx;
    color: #666;
}

.cell .value {
    display: flex;
    align-items: center;
    font-size: 30rpx;
    color: #000;
}
</style>
