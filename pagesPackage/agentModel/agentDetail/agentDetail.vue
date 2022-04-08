<template>
    <view class="agentDetailPage">
        <view class="agentDetail">
            <view class="agentStateBox">
                <image :src="agentItem.agentWxAvatar" v-if="agentItem.status === 1"></image>
                <image src="https://fscdn.zto.com/fs8/M00/13/EA/wKhBD15CaEyAOhliAAASwsWNCD4461.png" v-if="agentItem.status === 0"></image>
                <view class="userNameBox" v-if="agentItem.status === 1">
                    <view>{{ agentItem.agentWxNickname }}</view>
                    <view class="agentState">已合作</view>
                </view>
                <view class="userNameBox" v-if="agentItem.status === 0">已终止</view>
                <view class="agentStatePrompt" v-if="agentItem.status === 0">您的代理关系已被终止，代理已无法提交订单给您</view>
            </view>

            <view class="agentDetailItem">
                <view>申请人</view>
                <view class="itemCon ellipsis">{{ agentItem.agentName }}</view>
            </view>

            <view class="agentDetailItem">
                <view>手机号</view>
                <view class="itemCon ellipsis phoneColor">{{ agentItem.mobile }}</view>
            </view>

            <view class="agentDetailItem">
                <view>联系地址</view>
                <view class="itemCon ellipsis">{{ agentItem.contactProvince + agentItem.contactCity + agentItem.contactCounty + agentItem.address }}</view>
            </view>

            <view class="agentDetailItem">
                <view>证件类型</view>
                <view class="itemCon ellipsis">{{ papers[agentItem.idType - 1].name }}</view>
            </view>

            <view class="agentDetailItem">
                <view>证件号</view>
                <view class="itemCon ellipsis">{{ agentItem.idNumber }}</view>
            </view>

            <view class="agentDetailItem">
                <view>公司名称</view>
                <view class="itemCon ellipsis">{{ agentItem.agentCompanyName }}</view>
            </view>

            <view class="agentDetailItem">
                <view>公司地址</view>
                <view class="itemCon ellipsis">{{ agentItem.companyAddress }}</view>
            </view>

            <view class="agentDetailItem">
                <view>公司电话</view>
                <view class="itemCon ellipsis">{{ agentItem.agentCompanyMobile }}</view>
            </view>
        </view>

        <view class="agentDateBox marginBottom">
            <view class="dateItem">
                <view>申请时间</view>
                <view class="itemCon">{{ agentItem.applyDate }}</view>
            </view>
            <view class="dateItem" v-if="agentItem.status === 0">
                <view>终止时间</view>
                <view class="itemCon">{{ agentItem.endTime }}</view>
            </view>
        </view>

        <view class="cooperateBox">
            <button class="endCooperateBtn" v-if="agentItem.status === 1" @tap.stop.prevent="breakUpPartnership">终止合作</button>
            <button class="cooperateBtn" v-if="agentItem.status === 0" @tap.stop.prevent="handleRecooperate">重新合作</button>
        </view>
    </view>
</template>

<script>
// pages/agentDetail/agentDetail.js
import { updateSupplierAgentRelationship } from '../../../utils/service';
export default {
    data() {
        return {
            agentItem: {
                agentWxAvatar: '',
                status: 0,
                agentWxNickname: '',
                agentName: '',
                mobile: '',
                contactProvince: '',
                contactCity: '',
                contactCounty: '',
                address: '',
                idType: 0,
                idNumber: '',
                agentCompanyName: '',
                companyAddress: '',
                agentCompanyMobile: '',
                applyDate: '',
                endTime: ''
            },
            // 代理信息
            papers: [
                {
                    type: '01',
                    name: '居民身份证'
                },
                {
                    type: '02',
                    name: '临时居民身份证'
                },
                {
                    type: '03',
                    name: '户口簿'
                },
                {
                    type: '04',
                    name: '中国公民护照'
                },
                {
                    type: '05',
                    name: '外国公民护照'
                },
                {
                    type: '06',
                    name: '军人证'
                },
                {
                    type: '07',
                    name: '武装警察证'
                },
                {
                    type: '08',
                    name: '港澳通行证'
                },
                {
                    type: '09',
                    name: '台湾通行证'
                }
            ]
        };
    }
    /**
     * 生命周期函数--监听页面加载
     */,
    onLoad: function (options) {
        if (options.agentItem) {
            this.setData({
                agentItem: JSON.parse(options.agentItem)
            });
        }
    },
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {},
    methods: {
        // 终止合作
        breakUpPartnership: function () {
            let item = this.agentItem;
            uni.showModal({
                title: '提示',
                content: '确认终止合作？终止合作后，代理将无法提交订单给你',
                confirmText: '终止合作',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',

                success(res) {
                    if (res.confirm) {
                        updateSupplierAgentRelationship({
                            supplierAgentRelationDto: JSON.stringify({
                                id: item.id,
                                status: 0
                            })
                        }).then((res) => {
                            if (res.status) {
                                uni.showToast({
                                    title: '合作已终止',
                                    icon: 'none',
                                    mask: true
                                });
                                uni.navigateBack({
                                    delta: 1
                                });
                            } else {
                                if (res.statusCode === 201) {
                                    uni.showModal({
                                        title: '终止失败',
                                        content: '亲，终止合作前请先把该代理提交的订单处理完成',
                                        showCancel: false,
                                        confirmText: '知道了',
                                        confirmColor: '#3B95FA',
                                        success: (res) => {}
                                    });
                                } else {
                                    uni.showToast({
                                        title: res.message,
                                        icon: 'none',
                                        mask: true
                                    });
                                }
                            }
                        });
                    } else if (res.cancel) {
                    }
                }
            });
        },

        // 重新合作
        handleRecooperate: function () {
            let item = this.agentItem;
            uni.showModal({
                title: '提示',
                content: '确认重新合作？重新合作后，该代理将可以重新提交订单给您',
                confirmText: '重新合作',
                cancelColor: '#333333',
                confirmColor: '#3B95FA',

                success(res) {
                    if (res.confirm) {
                        updateSupplierAgentRelationship({
                            supplierAgentRelationDto: JSON.stringify({
                                id: item.id,
                                status: 1
                            })
                        }).then((res) => {
                            if (res.status) {
                                uni.showToast({
                                    title: '已重新合作',
                                    icon: 'none',
                                    mask: true
                                });
                                uni.navigateBack({
                                    delta: 1
                                });
                            } else {
                                uni.showToast({
                                    title: res.message,
                                    icon: 'none',
                                    mask: true
                                });
                            }
                        });
                    } else if (res.cancel) {
                    }
                }
            });
        }
    }
};
</script>
<style>
/* pages/agentDetail/agentDetail.wxss */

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

.agentDetail {
    background: #fff;
    margin-bottom: 20rpx;
}

.agentStateBox {
    text-align: center;
    font-size: 34rpx;
    color: #333333;
    padding: 50rpx 30rpx 30rpx;
}

.agentStateBox image {
    width: 160rpx;
    height: 160rpx;
    border-radius: 50%;
    margin-bottom: 20rpx;
}

.userNameBox {
    margin-bottom: 20rpx;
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
    background: #3b95fa;
    border-radius: 36rpx;
}

.agentStatePrompt {
    font-size: 24rpx;
    color: #999;
}

.agentDetailItem {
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

.phoneColor {
    color: #3b95fa;
}

.agentDateBox {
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
    color: #3b95fa;
    line-height: 88rpx;
    border-color: #3b95fa;
}

.endCooperateBtn::after {
    border-color: #3b95fa;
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

.marginBottom {
    padding-bottom: 150rpx;
}
</style>
