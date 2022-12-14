<template>
    <view class="supplierDetailPage">
        <view class="supplierDetail">
            <view class="supplierStateBox">
                <image src="https://fscdn.zto.com/fs8/M00/13/EA/wKhBD15CaEyAOhliAAASwsWNCD4461.png" v-if="status === 0"></image>
                <image :src="supplierInfoVo.wxAvatar" v-if="status === 1"></image>
                <view class="userNameBox" v-if="status === 1">
                    <view>{{ supplierInfoVo.wxNickname }}</view>
                    <view class="agentState">已合作</view>
                </view>
                <view class="userNameBox" v-if="status === 0">终止合作</view>
                <view class="supplierStatePrompt" v-if="status === 0">
                    <text>抱歉，您与供货商</text>
                    <text class="companyColor">{{ supplierInfoVo.companyName }}</text>
                    <text>代理关系已被解除，如有疑问，请联系商家。</text>
                </view>
            </view>

            <view :class="'supplierInfoBox ' + (status === 1 ? 'flexStyle' : '')">
                <image :src="supplierInfoVo.wxAvatar" v-if="status === 0"></image>
                <view class="lableCompanny" v-if="status === 1">公司名称</view>
                <view>
                    <view class="supplierInfoPrompt" v-if="status === 0">供货商信息</view>
                    <view :class="'ellipsis ' + (status === 0 ? 'supplierInfo' : '')">
                        <text class="supplierName" v-if="status === 0">{{ supplierInfoVo.wxNickname }}</text>
                        <text>{{ supplierInfoVo.companyName }}</text>
                    </view>
                </view>
            </view>
        </view>

        <view class="supplierItem">
            <view class="supplierDetailItem" @tap="toApplicantDetail">
                <view>申请人</view>
                <view class="applicant">
                    <view class="itemCon ellipsis">{{ agentInfoVo.userName }}</view>
                    <image class="leftArrow" src="/static/pages/images/left-arrow.png"></image>
                </view>
            </view>

            <view class="supplierDetailItem">
                <view>公司名称</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.companyName }}</view>
            </view>

            <view class="supplierDetailItem">
                <view>公司电话</view>
                <view class="itemCon ellipsis">{{ agentInfoVo.companyMobile }}</view>
            </view>
        </view>

        <view class="supplierDateBox">
            <view class="dateItem">
                <view>申请时间</view>
                <view class="itemCon">{{ agentInfoVo.cooperationTime }}</view>
            </view>
            <view class="dateItem" v-if="status === 0">
                <view>终止时间</view>
                <view class="itemCon">{{ endCooperationTime }}</view>
            </view>
        </view>

        <view class="cooperateBox">
            <button class="endCooperateBtn" @tap.stop.prevent="handleEditApply">修改申请</button>
        </view>
    </view>
</template>

<script>
// pagesPackage/agentModel/supplierDetail/supplierDetail.js
export default {
    data() {
        return {
            agentInfoVo: {
                userName: '',
                companyName: '',
                companyMobile: '',
                cooperationTime: ''
            },

            // 代理人信息 remark 备注 companyProvince 公司省 companyCity公司市 companyCounty 公司区
            supplierInfoVo: {
                wxAvatar: '',
                wxNickname: '',
                companyName: ''
            },

            // 供货商信息
            status: 1,

            // 0:合作终止;1:合作中， 2：未建立合作关系
            // 终止时间
            endCooperationTime: null,

            relationId: ''
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        if (options.supplierItem) {
            let supplierItem = JSON.parse(options.supplierItem);
            this.setData({
                agentInfoVo: supplierItem.agentInfoVo,
                supplierInfoVo: supplierItem.supplierInfoVo,
                status: supplierItem.status,
                // 0:合作终止;1:合作中
                relationId: supplierItem.relationId,
                endCooperationTime: supplierItem.endCooperationTime // 终止时间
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
        // 申请人详情
        toApplicantDetail() {
            const agentInfoVo = JSON.stringify(this.agentInfoVo);
            uni.navigateTo({
                url: `/pagesPackage/agentModel/userInfo/userInfo?agentInfoVo=${agentInfoVo}`
            });
        },

        // 修改申请
        handleEditApply: function () {
            let agentInfoVo = JSON.stringify(this.agentInfoVo);
            let relationId = this.relationId;
            uni.navigateTo({
                url: `/pagesPackage/agentModel/applyAgent/applyAgent?agentInfoVo=${agentInfoVo}&relationId=${relationId}`
            });
        }
    }
};
</script>
<style>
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

.supplierDetail {
    background: #fff;
    margin-bottom: 20rpx;
}

.supplierStateBox {
    text-align: center;
    font-size: 34rpx;
    color: #333333;
    padding: 50rpx 30rpx 30rpx;
    border-bottom: 2rpx solid #e6e6e6;
}

.supplierInfoBox {
    padding: 20rpx 30rpx 30rpx;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

.flexStyle {
    justify-content: space-between;
    font-size: 30rpx;
}

.lableCompanny {
    color: #666666;
    font-size: 30rpx;
}

.supplierInfoBox image {
    width: 60rpx;
    height: 60rpx;
    margin-right: 20rpx;
    border-radius: 50%;
}

.supplierInfoPrompt {
    font-size: 24rpx;
    color: #666666;
    margin-bottom: 10rpx;
}

.supplierInfo {
    font-size: 30rpx;
    color: #333333;
    width: 600rpx;
}

.supplierName {
    margin-right: 20rpx;
}

.supplierStateBox image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    margin-bottom: 20rpx;
}

.userNameBox {
    margin-bottom: 20rpx;
    font-size: 34rpx;
    display: flex;
    align-items: center;
    justify-content: center;
}

.agentState {
    width: 100rpx;
    height: 36rpx;
    line-height: 36rpx;
    font-size: 24rpx;
    color: #fff;
    text-align: center;
    background: #0699EE;
    border-radius: 36rpx;
}

.companyColor {
    color: #0699EE;
}

.supplierStatePrompt {
    width: 530rpx;
    font-size: 24rpx;
    color: #999;
    margin: 0 auto;
}

.supplierItem {
    background: #fff;
    margin-bottom: 20rpx;
}

.applicant {
    display: flex;
    align-items: center;
}

.leftArrow {
    width: 24rpx;
    height: 30rpx;
    margin-left: 20rpx;
}

.supplierDetailItem {
    padding: 20rpx 30rpx;
    font-size: 30rpx;
    color: #666666;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.supplierDetailItem:not(:last-child) {
    border-bottom: 2rpx solid #e6e6e6;
}

.itemCon {
    color: #333;
    max-width: 400rpx;
}

.phoneColor {
    color: #0699EE;
}

.supplierDateBox {
    background: #fff;
}

.dateItem {
    padding: 20rpx 30rpx;
    font-size: 30rpx;
    color: #666666;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.dateItem:not(:last-child) {
    border: 2rpx solid #e6e6e6;
}

.cooperateBox {
    padding: 10rpx 20rpx;
    width: 100%;
    position: fixed;
    bottom: 0;
    background: #fff;
    box-sizing: border-box;
}

.endCooperateBtn {
    height: 88rpx;
    font-size: 32rpx;
    background: #fff;
    color: #0699EE;
    line-height: 88rpx;
    border-color: #0699EE;
}

.endCooperateBtn::after {
    border-color: #0699EE;
}

.cooperateBtn {
    height: 88rpx;
    font-size: 32rpx;
    background: #fff;
    color: #333333;
    line-height: 88rpx;
    border-color: #333333;
}

.cooperateBtn::after {
    border-color: #333333;
}
</style>
