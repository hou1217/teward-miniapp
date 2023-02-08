<template>
    <!-- pagesPackage/agentModel/userInfo/userInfo.wxml -->
    <view class="userInfoBox">
        <view class="userInfoDetail">
            <view class="userInfoDetailItem">
                <view>姓名</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.userName }}</view>
            </view>

            <view class="userInfoDetailItem">
                <view>手机号</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.mobile }}</view>
            </view>

            <view class="userInfoDetailItem">
                <view>证件类型</view>
                <view class="itemCon ellipsis">{{ papers[agentInfoVo.idType - 1].name }}</view>
            </view>

            <view class="userInfoDetailItem">
                <view>证件号码</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.idNumber }}</view>
            </view>

            <view class="userInfoDetailItem">
                <view>省市区</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.contactProvince + '-' + agentInfoVo.contactCity + '-' + agentInfoVo.contactCounty }}</view>
            </view>

            <view class="userInfoDetailItem">
                <view>详细地址</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.address }}</view>
            </view>
        </view>
    </view>
</template>

<script>
// pagesPackage/agentModel/userInfo/userInfo.js
export default {
    data() {
        return {
            agentInfoVo: {
                userName: '',
                mobile: '',
                idType: 0,
                idNumber: '',
                contactProvince: '',
                contactCity: '',
                contactCounty: '',
                address: ''
            },
            // 代理人信息
            papers: [
                {
                    type: 1,
                    name: '居民身份证'
                },
                {
                    type: 2,
                    name: '临时居民身份证'
                },
                {
                    type: 3,
                    name: '户口簿'
                },
                {
                    type: 4,
                    name: '中国公民护照'
                },
                {
                    type: 5,
                    name: '外国公民护照'
                },
                {
                    type: 6,
                    name: '军人证'
                },
                {
                    type: 7,
                    name: '武装警察证'
                },
                {
                    type: 8,
                    name: '港澳通行证'
                },
                {
                    type: 9,
                    name: '台湾通行证'
                }
            ] // 证件类型
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        if (options.agentInfoVo) {
            this.setData({
                agentInfoVo: JSON.parse(options.agentInfoVo)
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
    methods: {}
};
</script>
<style>
/* pagesPackage/agentModel/userInfo/userInfo.wxss */

/* 省略号 */
.ellipsis {
    text-overflow: ellipsis;
    overflow: hidden;
    word-wrap: break-word;
}

/* 换行 */
.wordWrap {
    word-wrap: break-word;
    word-break: break-all;
    overflow: hidden;
}

.userInfoDetail {
    background: #fff;
    margin: 20rpx 0;
}

.userInfoDetailItem {
    padding: 20rpx 30rpx;
    font-size: 30rpx;
    color: #666666;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2rpx solid #e6e6e6;
}

.itemCon {
    color: #333;
    max-width: 400rpx;
}
</style>
